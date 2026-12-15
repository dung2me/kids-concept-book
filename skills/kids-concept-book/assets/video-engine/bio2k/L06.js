// 7세판 6. 끝 마개 (텔로미어) — 신발끈 하나로 끝까지: 닳는 마개 → 마개가 지켜요 → 다 닳으면 풀풀 → 끈이 DNA 블록으로 바뀌어요 → 몸속
LESSONS[5] = {
  scene: 'k7_caps', law: '끝이 조금씩 닳아요', title: '보리의 신발끈 마개',
  cam: [0, 1.6, 5.6], tgt: [0, 1.0, 0], fit: 1.0, T: 21,
  story: '지난번엔 조각조각 이어 썼지요? 오늘은 보리의 신발끈 끝에 달린 회색 마개를 봐요.',
  watch: [
    ['보리가 신발을 신을 때마다 끈이 구멍을 쏙 지나가요. 1번, 2번, 3번… 회색 마개가 한 칸씩 닳아요.', 13],
    ['마개가 남아 있으면 끈 끝이 단단해서 구멍에 쏙! 끈이 풀리지 않아요.', 10, '🔍 「마개 끝」을 누르면 마개가 구멍을 쏙 지나가는 순간이 천천히 되풀이돼요'],
    ['마지막 마개까지 닳았어요. 끈 끝이 풀풀 풀려서 구멍에 안 들어가요!', 10, '🔍 「풀린 끝」을 누르면 끈이 풀풀 풀리는 순간이 천천히 되풀이돼요'],
    ['신발끈을 크게 보면… 끈이 DNA 블록으로 바뀌어요! 회색 마개는 회색 마개 블록이 돼요.', 11, '🔍 「오른쪽 끝」을 누르면 회색 마개가 회색 블록으로 바뀌는 순간이 되풀이돼요'],
    ['몸속 DNA도 베낄 때마다 끝 마개 블록이 한 칸씩 닳아요. 그래도 안쪽 색깔 블록은 그대로!', 12, '🔍 「오른쪽 끝」을 누르면 마개 블록이 한 칸 떨어지는 순간이 천천히 되풀이돼요'],
  ],
  q: '회색 마개는 신발을 신을 때마다 어떻게 됐나요?',
  choices: [['✂️', '조금씩 닳았어요!'], ['📏', '점점 더 길어졌어요!'], ['🌈', '무지개색이 됐어요!']], answer: 0,
  hint: '1번, 2번, 3번 신을 때마다 회색 마개 칸이 하나씩 떨어졌지요?',
  q2: 'DNA 끝 회색 마개 블록은 무엇을 지켜요?',
  choices2: [['🛡️', '안쪽 블록을 지켜요!'], ['🎀', '리본을 예쁘게 묶어요!'], ['🍬', '간식 블록을 숨겨요!']], answer2: 0,
  hint2: '회색 마개 블록이 닳아도 가운데 색깔 블록은 그대로였어요. 신발끈 마개가 끈을 지킨 것처럼요!',
  kid: '안쪽 블록을 지켜요!',
  name: { kid: '끝 마개', term: '텔로미어', what: 'DNA 양쪽 끝에 붙은 회색 마개 블록이에요. 신발끈 마개처럼, 베낄 때마다 조금씩 닳지만 안쪽의 중요한 블록을 지켜 줘요.' },
  habit: '신발끈은 살살 당겨서 묶어요. 끈 끝 마개가 오래가요!',
  adult: '어른용 · 텔로미어: 염색체 끝의 TTAGGG 반복 서열과 보호 단백질(셸터린)로 된 구조. 지연 가닥 맨 끝의 프라이머 자리를 채울 수 없는 말단 복제 문제 때문에 복제할 때마다 조금씩 짧아지고, 충분히 짧아지면 세포는 분열을 멈춘다(복제 노화). 생식세포·줄기세포는 텔로머레이스로 다시 늘린다. 비유: 신발끈 끝 마개(aglet) = 닳아도 안쪽 유전자를 지키는 끝 마개, 회색 = 마개 블록.',
};

SCENES.k7_caps = (g) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const GREY = '#9ca3af', LACE = '#f43f5e', RY = 1.25, RX = -.5, SEGW = .19, NSEG = 4, XL = -1.4, XR = .6;

  // ═════ 신발과 신발끈 (장면 1~3) ═════
  const SH = new THREE.Group(); g.add(SH);
  SH.add(floor(7, 3.2, '#e0f2fe'));
  SH.add(box(2.4, .22, 1.2, '#ffffff', .9, .11, 0), box(2.0, .8, 1.1, '#60a5fa', 1.0, .6, 0));
  const toe = ball(.5, '#60a5fa', 1.95, .52, 0); toe.scale.set(1, .75, .95); SH.add(toe);
  SH.add(box(.7, .42, 1.0, '#3b82f6', .15, .98, 0), cyl(.04, .04, .35, '#cbd5e1', RX, 1.0, 0));
  const ring = mesh(new THREE.TorusGeometry(.16, .045, 8, 28), '#e5e7eb', RX, RY, 0); ring.rotation.y = Math.PI / 2; SH.add(ring);
  const lace = rod(.06, LACE); SH.add(lace);
  const caps = Array.from({ length: NSEG }, () => { const c = cyl(.078, .078, SEGW - .02, GREY); c.rotation.z = Math.PI / 2; SH.add(c); return c; });
  const fallCap = cyl(.078, .078, SEGW - .02, GREY); fallCap.rotation.z = Math.PI / 2; fallCap.material.transparent = true; SH.add(fallCap);
  const threads = Array.from({ length: 5 }, () => { const r = rod(.022, '#fb7185'); SH.add(r); return r; });
  const bori = animal('bear', '#c68642', .75); bori.position.set(-2.4, 0, .9); bori.rotation.y = .5; SH.add(bori);
  const cntL = ['1번', '2번', '3번'].map(s => { const l = label(s, .5, '#fde047'); l.position.set(-1.3, 2.3, 0); SH.add(l); return l; });
  const inL = label('쏙!', .5, '#fde047'), wornL = label('마개가 짧아졌어요', .4, '#fde047'), frayL = label('풀풀! 안 들어가요', .42, '#fecaca'), keepL = label('마개가 있으면 쏙!', .42, '#fde047');
  inL.position.set(RX + .4, 1.85, 0); wornL.position.set(-.6, 2.4, 0); frayL.position.set(-.8, 2.2, 0); keepL.position.set(-.6, 2.5, 0); SH.add(inL, wornL, frayL, keepL);
  let tipNow = V();
  // xe: 끈 끝 x, worn: 닳은 칸 수, fall: 떨어지는 칸 [0~1, x], fray: 풀림 0~1
  function setLace(t, xe, worn, fall, fray) {
    const r = NSEG - worn, endX = xe - r * SEGW;
    stick(lace, V(-2.7, RY, 0), V(endX + .01, RY, 0));
    caps.forEach((c, j) => { c.visible = j < r; c.position.set(xe - SEGW / 2 - j * SEGW, RY, 0); });
    fallCap.visible = !!fall && fall[0] < 1;
    if (fallCap.visible) { const k = fall[0]; fallCap.position.set(fall[1] + .3 * k, RY - 1.3 * k * k, .25 * k); fallCap.rotation.x = 4 * k; fallCap.material.opacity = 1 - k * k; }
    threads.forEach((m, j) => {
      m.visible = fray > .01;
      if (!m.visible) return;
      const a = (j - 2) * .45 * fray;
      stick(m, V(endX - .02, RY, 0), V(endX + .28 + .1 * fray, RY + .3 * Math.sin(a) * (1 + .4 * fray) + .02 * Math.sin(t * 6 + j), .32 * Math.cos(a) * fray * (j % 2 ? 1 : -1)));
    });
    tipNow = V(xe, RY, 0);
  }
  function bear(t, happy) {
    bori.userData.armR.rotation.z = happy ? -2.2 - .3 * Math.sin(t * 7) : 0; waddle(bori, t, happy ? .5 : .12);
    bori.userData.head.rotation.y = 0;
  }
  // 장면 1: 세 번 신기 → 한 칸씩 닳기
  const C0 = .6, CL = 3.9;
  function wearScene(t) {
    const nm = naming();
    let worn = 0, xe = XL, fall = null;
    for (let c = 0; c < 3; c++) {
      const u = t - (C0 + CL * c);
      if (u > 2.2) worn = c + 1;
      if (u >= 0 && u < CL) {
        xe = u < 1.4 ? lerp(XL, XR, ease(u / 1.4)) : u < 2.6 ? XR : lerp(XR, XL, seg(u, 2.6, 3.6));
        if (u > 2.2 && u < 3.4) fall = [seg(u, 2.2, 3.4), xe];
        cntL.forEach((l, i) => l.visible = i === c && !nm);
        ring.scale.setScalar(u > .55 && u < .95 ? 1.15 : 1);
        inL.visible = u > .7 && u < 1.6 && !nm;
      }
    }
    if (t > C0 + CL * 3) { xe = XL; cntL.forEach(l => l.visible = false); inL.visible = false; }
    if (t < C0) { cntL.forEach(l => l.visible = false); inL.visible = false; }
    setLace(t, xe, worn, fall, 0);
    wornL.visible = t > 12 && !nm; keepL.visible = frayL.visible = false;
    caps.forEach((c, j) => c.scale.setScalar(t > 12 && j === 0 ? pulse(t) : 1));
    bear(t, t > 12);
  }
  // 장면 2: 마개가 남아 있으면 쏙 (두 번)
  function keepScene(t) {
    const nm = naming();
    const u = t % 5, xe = u < 1.6 ? lerp(XL, XR, ease(u / 1.6)) : u < 3.4 ? XR : lerp(XR, XL, seg(u, 3.4, 4.6));
    setLace(t, xe, 3, null, 0);
    ring.scale.setScalar(u > .7 && u < 1.1 ? 1.15 : 1);
    caps.forEach(c => c.scale.setScalar(pulse(t)));
    inL.visible = u > .9 && u < 2.6 && !nm; keepL.visible = t > 1 && !nm; frayL.visible = wornL.visible = false;
    cntL.forEach(l => l.visible = false); bear(t, u > 1 && u < 3);
  }
  // 장면 3: 마지막 마개도 닳아요 → 풀풀 → 안 들어가요
  function frayScene(t) {
    const nm = naming();
    const worn = t > 1.6 ? 4 : 3, fall = t > 1.6 && t < 2.8 ? [seg(t, 1.6, 2.8), XL] : null;
    const fray = seg(t, 2.2, 4.0);
    let xe = XL;
    if (t > 4.4 && t < 7.6) { const u = t - 4.4; xe = u < 1.0 ? lerp(XL, RX - .3, ease(u)) : u < 2.4 ? RX - .3 + .05 * Math.sin(u * 30) : lerp(RX - .3, XL, seg(u, 2.4, 3.2)); }
    caps.forEach(c => c.scale.setScalar(1));
    setLace(t, xe, worn, fall, fray);
    ring.scale.setScalar(1);
    frayL.visible = t > 4.8 && !nm; keepL.visible = inL.visible = wornL.visible = false; cntL.forEach(l => l.visible = false);
    bori.userData.head.rotation.y = t > 5.5 && t < 8 ? .4 * Math.sin(t * 12) : 0; bori.userData.armR.rotation.z = 0; waddle(bori, t, .1);
  }

  // ═════ 다리: 신발끈이 DNA 블록으로 바뀌어요 (장면 4) + 몸속 (장면 5) ═════
  const s = .55, N = NSEG * 2 + 3, MID = 'ATG', GAPX = TOY_GAP * s, X = i => (i - (N - 1) / 2) * GAPX, YT = 1.35, YB = YT - .62 * s;
  const isCap = i => i < NSEG || i >= N - NSEG;
  const D = new THREE.Group(); g.add(D);
  const room = new THREE.Group(); D.add(room);
  room.add(mesh(new THREE.CircleGeometry(2.9, 48), '#fce7f3', 0, 1.1, -1.4), mesh(new THREE.TorusGeometry(2.9, .07, 8, 64), '#f9a8d4', 0, 1.1, -1.4));
  const roomL = label('몸속 세포 방', .38, '#be185d'); roomL.position.set(0, 2.75, -1.3); room.add(roomL);
  // 다리용 신발끈 (블록 자리와 똑같이)
  const BL = new THREE.Group(); D.add(BL);
  const bLace = rod(.06, LACE); stick(bLace, V(X(NSEG - 1) + GAPX / 2, YT, 0), V(X(N - NSEG) - GAPX / 2, YT, 0)); BL.add(bLace);
  const bCaps = []; for (let i = 0; i < N; i++) if (isCap(i)) { const c = cyl(.078, .078, GAPX - .03, GREY); c.rotation.z = Math.PI / 2; c.position.set(X(i), YT, 0); BL.add(c); bCaps.push(c); }
  const pairs = Array.from({ length: N }, (_, i) => {
    const b = isCap(i) ? 'G' : MID[i - NSEG], tp = toyCar(b, { s }), bt = toyCar(PAIR[b], { s }); bt.rotation.z = Math.PI;
    if (isCap(i)) for (const c of [tp, bt]) [c.userData.body, c.userData.stem, c.userData.shape].forEach(m => m.material.color.set(GREY));
    D.add(tp, bt); return { tp, bt, k: isCap(i) ? Math.min(i, N - 1 - i) : -1, i };
  });
  const dotL = label('● 회색 마개', .36, '#e5e7eb'), dot2 = label('● 회색 마개 블록', .36, '#e5e7eb'), dnaL = label('DNA 블록으로 바뀌어요!', .4, '#fde047');
  dotL.position.set(X(N - 2), YT + .75, 0); dot2.position.set(X(N - 2), YT - 1.05, 0); dnaL.position.set(0, YT + 1.4, 0); D.add(dotL, dot2, dnaL);
  const copier = critter(.3, '#f472b6', { eyeY: .45 }); D.add(copier);
  const cnt = ['1번 베꼈어요', '2번 베꼈어요', '3번 베꼈어요'].map(tx => { const l = label(tx, .4, '#fde047'); l.position.set(0, 2.55, 0); D.add(l); return l; });
  const safeL = label('안쪽은 그대로!', .44, '#fde047'); safeL.position.set(0, 2.55, 0); D.add(safeL);
  const glow = box(3 * GAPX + .2, 1.0, .1, tmat('#fde047', .3), 0, (YT + YB) / 2, -.35); D.add(glow);
  const resetPairs = (op) => pairs.forEach(({ tp, bt, i }) => {
    tp.visible = bt.visible = op > .01; tp.position.set(X(i), YT, 0); bt.position.set(X(i), YB, 0);
    tp.rotation.z = 0; bt.rotation.z = Math.PI; tp.scale.setScalar(1); bt.scale.setScalar(1);
    setOpacity(tp, op); setOpacity(bt, op);
  });
  function bridge(t) {
    const nm = naming(), k = seg(t, 2.4, 5.6);
    room.visible = false; copier.visible = false; cnt.forEach(l => l.visible = false); safeL.visible = glow.visible = false;
    BL.visible = k < .99; setOpacity(BL, 1 - k);
    bCaps.forEach(c => c.scale.setScalar(t > .6 && t < 2.4 ? pulse(t) : 1));
    resetPairs(k);
    dotL.visible = t < 4.2 && !nm; dot2.visible = t > 4.2 && !nm; dnaL.visible = t > 3 && t < 9 && !nm;
    pairs.forEach(({ tp, bt, k: kk }) => { if (kk >= 0 && t > 6.4) { const p = 1 + .1 * Math.abs(Math.sin(t * 5)); tp.scale.setScalar(p); bt.scale.setScalar(p); } });
  }
  function body(t) {
    const nm = naming();
    BL.visible = false; dotL.visible = dot2.visible = dnaL.visible = false;
    room.visible = true; roomL.visible = t < 2.4 && !nm;
    resetPairs(1);
    pairs.forEach(({ tp, bt, k, i }) => {
      const td = 2.8 + 3 * k, d = k >= 0 && k < 3 ? seg(t, td, td + .8) : 0, side = i < N / 2 ? -1 : 1;
      tp.visible = bt.visible = d < .99;
      tp.position.set(X(i) + side * .5 * d, YT - 2 * d * d, .6 * d); bt.position.set(X(i) + side * .5 * d, YB - 2 * d * d, .6 * d);
      tp.rotation.z = side * 1.2 * d; bt.rotation.z = Math.PI + side * 1.2 * d;
      const pk = t > 10 && k < 0 ? 1 + .08 * Math.abs(Math.sin(t * 4 + i)) : 1; tp.scale.setScalar(pk); bt.scale.setScalar(pk);
    });
    let pass = -1; for (let k = 0; k < 3; k++) if (t > 1 + 3 * k && t < 2.6 + 3 * k) pass = k;
    copier.visible = pass >= 0; if (pass >= 0) { const u = (t - 1 - 3 * pass) / 1.6; copier.position.set(lerp(-2.6, 2.6, u), YT + .85, .25); wobble(copier, t, 1.5); }
    let c = -1; for (let k = 0; k < 3; k++) if (t > 2.6 + 3 * k && t < 4 + 3 * k) c = k;
    cnt.forEach((l, i) => l.visible = i === c && !nm);
    safeL.visible = t > 10 && !nm; glow.visible = t > 10;
  }

  const draw = (t, ph) => {
    const shoe = ph === 1 || ph === 2 || ph === 3;
    SH.visible = shoe; D.visible = !shoe;
    if (ph === 1) wearScene(t); else if (ph === 2) keepScene(t); else if (ph === 3) frayScene(t);
    else if (ph === 4) bridge(t); else if (ph === 5) body(t);
    else if (t < 9) bridge(t); else body(t - 9);
  };
  const tipF = () => g.localToWorld(tipNow.clone());
  const rEnd = [X(N - 2), (YT + YB) / 2, 0];
  draw.spots = {
    1: [['🔍 마개 끝', tipF, 2.0, '구멍을 지날 때마다 회색 마개가 한 칸씩 닳아요', [.35, 1.35], { loop: [3.8, 7.2], slow: .5 }]],
    2: [['🔍 마개 끝', [RX, RY, 0], 2.0, '마개가 있으면 끈 끝이 단단해서 구멍에 쏙!', [.35, 1.35], { loop: [.4, 2.2], slow: .5 }]],
    3: [['🔍 풀린 끝', [RX - .4, RY, 0], 2.0, '마개가 다 닳으면 끈이 풀풀, 구멍에 안 들어가요', [.35, 1.35], { loop: [1.4, 6.6], slow: .5 }]],
    4: [['🔍 오른쪽 끝', rEnd, 2.2, '회색 마개가 그 자리에서 회색 마개 블록으로 바뀌어요', null, { loop: [1.6, 6.4], slow: .5 }]],
    5: [['🔍 오른쪽 끝', rEnd, 2.2, '베낄 때마다 끝 마개 블록이 한 칸씩 떨어져요', null, { loop: [5.4, 6.9], slow: .5 }], ['🔍 안쪽 블록', [0, (YT + YB) / 2, 0], 2.8, '안쪽 색깔 블록은 그대로예요', null, { loop: [9.8, 11.8], slow: .5 }]],
    0: [['🔍 오른쪽 끝', rEnd, 2.2, '회색 마개 → 회색 마개 블록', null, { loop: [1.6, 6.4], slow: .5 }], ['🔍 안쪽 블록', [0, (YT + YB) / 2, 0], 2.8, '마개가 닳아도 안쪽은 그대로', null, { loop: [17.8, 20.8], slow: .5 }]],
  };
  draw.cam = {
    1: [[4.3, 0], [7.4, -1]],
    2: [[.3, 0], [7.5, -1]],
    3: [[1.2, 0], [8.6, -1]],
    4: [[1.8, 0], [7.2, -1]],
    5: [[5.2, 0], [7.2, -1]],
    0: [[1.8, 0], [7.2, -1]],
  };
  return draw;
};
