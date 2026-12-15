// 양자물리 3권 6. 탈출 속도 — 빨간 공을 살살·세게·아주 세게 던지기 → 트램펄린 움푹한 구멍에서 빨간 공 굴려 빠져나가기
//  → 같은 자리에서 진보라 볼링공이 지구로, 빨간 공이 빨간 로켓으로 → 빠르기 막대가 노란 선을 넘어야 지구를 떠나요 → 깊은 구멍일수록 더 빨라야 해요
// 색 짝: 하늘색 천·격자 = 휘어진 공간 / 진보라 볼링공 = 지구(진보라 고리)·별 / 빨간 공 = 빨간 로켓 / 빨간 빠르기 막대 + 노란 선 = 빠져나가는 빠르기
LESSONS[5] = {
  scene: 'q3_escape', law: '빠져나가려면 얼마나 빨라야 할까', title: '빨간 공과 빨간 로켓',
  cam: [0, 3.7, 6.3], tgt: [0, 1.0, 0], fit: 1.25, T: 13,
  story: '지난번엔 무거운 공이 천을 움푹하게 했지요? 그럼 움푹한 곳에서 빠져나오려면?',
  watch: [
    ['보리가 빨간 공을 위로 던져요. 살살, 세게, 아주 세게! 세게 던질수록 높이 올라가지만, 다시 떨어져요.', 10, '🔍 「아주 세게」를 누르면 높이 올라갔다 떨어지는 공이 천천히 되풀이돼요'],
    ['트램펄린 가운데 진보라 볼링공이 있어서 천이 움푹해요. 빨간 공을 살살, 세게 굴리면 다시 굴러오고, 아주 세게 굴려야 빠져나가요.', 12.5, '🔍 「가장자리 넘기」를 누르면 빨간 공이 빠져나가는 순간이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 진보라 공은 지구, 빨간 공은 빨간 로켓이 돼요. 빠르기 막대가 노란 선을 넘으면 지구를 떠나요.', 13, '🔍 「바뀌는 공」을 누르면 빨간 공이 로켓으로 바뀌는 순간이 천천히 되풀이돼요'],
    ['로켓이 느리면 움푹한 길을 다 못 올라가서 다시 미끄러져 와요. 노란 선보다 빨라야 빠져나가요!', 12, '🔍 「모자란 로켓」을 누르면 미끄러져 오는 로켓이 천천히 되풀이돼요'],
    ['구멍이 더 깊으면? 무겁고 작게 뭉친 별은 구멍이 깊어서, 같은 빠르기로는 못 나가요. 더 빨라야 해요!', 13, '🔍 「깊은 구멍」을 누르면 깊은 구멍에서 다시 미끄러지는 로켓이 천천히 되풀이돼요'],
  ],
  q: '보리가 빨간 공을 아주 세게 던지면 어떻게 됐나요?',
  choices: [['⬆️', '더 높이 올라가요!'], ['💨', '공이 사라져요!'], ['🕳️', '땅으로 쏙 들어가요!']], answer: 0,
  hint: '살살, 세게, 아주 세게… 세게 던질수록 공이 어디까지 갔나요? 그래도 다시 떨어졌지요?',
  q2: '진보라 공이 만든 깊은 구멍에서 빨간 로켓이 빠져나가려면?',
  choices2: [['🚀', '아주 빨라야 해요!'], ['🐢', '아주 천천히 가요!'], ['🔍', '로켓이 작아야 해요!']], answer2: 0,
  hint2: '빨간 빠르기 막대가 노란 선을 넘었을 때만 로켓이 떠났지요?',
  kid: '아주 빨라야 빠져나가요!',
  name: { term: '탈출 속도', kid: '빠져나가는 빠르기', what: '끌어당기는 별이나 행성에서 다시 떨어지지 않고 빠져나가려면 필요한 빠르기예요. 무겁고 작게 뭉친 별일수록 더 빨라야 해요.' },
  habit: '공은 사람이 없는 넓은 곳에서 위로 던져요.',
  adult: { core: '탈출 속도: 끌어당기는 천체를 벗어나 다시 떨어지지 않으려면 필요한 최소 빠르기.', cond: ['질량이 클수록, 같은 질량이라도 크기가 작을수록(더 촘촘할수록) 탈출 속도가 커진다.', '지구 약 11.2 km/s(시속 약 4만 km), 달 약 2.4 km/s, 해 표면 약 618 km/s.'], life: '로켓은 이 빠르기를 대포처럼 한 번에 내지 않고, 엔진을 오래 태우며 점점 빨라진다.', map: '빨간 공 = 로켓, 움푹한 천 = 지구(별)가 휘게 한 공간, 깊은 구멍 = 무겁고 작은 별', more: '빛의 빠르기는 약 30만 km/s다. 탈출 속도가 이보다 커지면 빛도 나오지 못한다(→ 7편 블랙홀).' },
};

SCENES.q3_escape = (g, ctx) => {
  const RED = '#ef4444', PURP = '#4c1d95', GRIDC = '#93c5fd', CLOTH = '#dbeafe', YEL = '#fde047', ORANGE = '#fb923c', SPACE = '#0b1026';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const G = [0, 1, 2, 3, 4, 5].map(() => { const q = new THREE.Group(); g.add(q); return q; });
  const L2 = (txt, sz, col, x, y, z, par) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); return l; };
  const cA = new THREE.Color(BOOK.sceneBg), cB = new THREE.Color(SPACE), cT = new THREE.Color();
  const setBg = k => { cT.copy(cA).lerp(cB, k); ctx.bg(cT); };
  const _up = V(0, 1, 0);

  // ── 움푹한 천(트램펄린·우주 공간) ──
  function mkWell(par, { cx = 0, cy = 1.5, D = 1.3, a = .5, R = 2.0, Rout = 2.7, rings = [.25, .5, .8, 1.15, 1.55, 2.0, 2.35, 2.7], spokes = 16 } = {}) {
    const k0 = a / (R + a), h = r => r >= R ? 0 : -D * (a / (r + a) - k0) / (1 - k0);
    const dh = r => (h(r + .01) - h(Math.max(0, r - .01))) / (r < .01 ? .01 + r : .02);
    const pts = []; for (let i = 0; i <= 48; i++) { const r = .001 + Rout * Math.pow(i / 48, 1.3); pts.push(new THREE.Vector2(r, h(r))); }
    const clothM = new THREE.MeshStandardMaterial({ color: CLOTH, side: THREE.DoubleSide, transparent: true, opacity: .96, roughness: .75 });
    const cloth = new THREE.Mesh(new THREE.LatheGeometry(pts, 56), clothM); cloth.position.set(cx, cy, 0); par.add(cloth);
    const seg = [], push = (p, q) => seg.push(p.x, p.y, p.z, q.x, q.y, q.z);
    rings.filter(r => r <= Rout + .001).forEach(r => { for (let i = 0; i < 64; i++) { const a1 = i / 64 * Math.PI * 2, a2 = (i + 1) / 64 * Math.PI * 2; push(V(r * Math.cos(a1), h(r) + .012, r * Math.sin(a1)), V(r * Math.cos(a2), h(r) + .012, r * Math.sin(a2))); } });
    for (let s = 0; s < spokes; s++) { const an = s / spokes * Math.PI * 2; for (let i = 0; i < 30; i++) { const r1 = .05 + (Rout - .05) * i / 30, r2 = .05 + (Rout - .05) * (i + 1) / 30; push(V(r1 * Math.cos(an), h(r1) + .012, r1 * Math.sin(an)), V(r2 * Math.cos(an), h(r2) + .012, r2 * Math.sin(an))); } }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
    const lineM = new THREE.LineBasicMaterial({ color: GRIDC, transparent: true, opacity: 1 });
    const lines = new THREE.LineSegments(lg, lineM); lines.position.set(cx, cy, 0); par.add(lines);
    const surf = (r, off = 0) => { const s = dh(r), n = Math.hypot(1, s); return V(cx + r - s / n * off, cy + h(r) + off / n, 0); };
    const tan = r => { const s = dh(r), n = Math.hypot(1, s); return V(1 / n, s / n, 0); };
    return { h, surf, tan, cloth, clothM, lines, lineM, cx, cy, D, Rout };
  }
  function mkFrame(par, w) {
    const fr = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: .5, transparent: true });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(w.Rout + .05, .07, 10, 64), m); ring.position.set(w.cx, w.cy, 0); ring.rotation.x = Math.PI / 2; fr.add(ring);
    for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2 + .26, l = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, w.cy, 10), m); l.position.set(w.cx + (w.Rout + .05) * Math.cos(an), w.cy / 2, (w.Rout + .05) * Math.sin(an)); fr.add(l); }
    par.add(fr); fr.userData.m = m; return fr;
  }
  function mkBowl(par, r = .38) {
    const b = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: PURP, roughness: .25, transparent: true });
    b.add(new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), m));
    [[-.1, .22], [.1, .22], [0, .05]].forEach(([x, y]) => { const hm = new THREE.MeshStandardMaterial({ color: '#1e1b4b', transparent: true }), hole = new THREE.Mesh(new THREE.SphereGeometry(r * .13, 10, 8), hm); hole.position.set(x * r / .38, y * r / .38, r * .93); b.add(hole); });
    par.add(b); return b;
  }
  function mkEarth(par, r = .4) {
    const e = new THREE.Group();
    e.add(ball(r, '#3b82f6'));
    [[.5, .6, .62], [-.62, .15, .77], [.1, -.55, .83], [.7, -.2, -.6]].forEach(([x, y, z]) => { const v = V(x, y, z).normalize().multiplyScalar(r * .82); const p = ball(r * .36, '#22c55e', v.x, v.y, v.z); p.scale.set(1, .8, 1); e.add(p); });
    const ringO = mesh(new THREE.TorusGeometry(r * 1.35, r * .08, 8, 48), PURP); ringO.rotation.x = Math.PI / 2; e.add(ringO);
    par.add(e); return e;
  }
  function mkRocket(par, s = 1) {
    const r = new THREE.Group(); r.scale.setScalar(s);
    r.add(cyl(.075, .075, .3, RED, 0, .19, 0), mesh(new THREE.ConeGeometry(.075, .15, 16), '#f8fafc', 0, .415, 0), ball(.03, '#bfdbfe', 0, .25, .07));
    for (const k of [-1, 1]) r.add(box(.04, .12, .12, RED, k * .09, .08, 0));
    const fm = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, depthWrite: false });
    const flame = new THREE.Mesh(new THREE.ConeGeometry(.065, .24, 12), fm); flame.rotation.x = Math.PI; flame.position.y = -.1; r.add(flame);
    r.userData.flame = flame; par.add(r); return r;
  }
  const setFlame = (rk, on, t) => { const f = rk.userData.flame; f.visible = !!on; if (on) { f.scale.set(1, .8 + .4 * Math.abs(Math.sin(t * 23)), 1); f.material.opacity = .9; } };
  // 로켓·공을 천 위 r 자리에 (가장자리를 넘으면 lift: 위로 날아가요)
  const placeRocket = (rk, w, r, lift = 0) => {
    if (r <= w.Rout || lift <= 0) { const rr = Math.min(r, w.Rout); rk.position.copy(w.surf(rr, .09)); rk.quaternion.setFromUnitVectors(_up, w.tan(rr)); return; }
    const p = w.surf(w.Rout, .09); rk.position.set(p.x + (r - w.Rout), p.y + lift, 0);
    rk.quaternion.setFromUnitVectors(_up, V(1, lift / Math.max(.2, r - w.Rout), 0).normalize());
  };
  const placeBall = (b, w, r, rb) => { b.position.copy(w.surf(Math.min(r, w.Rout), rb)); b.rotation.z = -r / rb; };
  // 빨간 빠르기 막대 + 노란 선(빠져나가는 빠르기)
  function mkBar(par, x, y, z, lineH, txt) {
    const b = new THREE.Group(); b.position.set(x, y, z); par.add(b);
    const fr = box(.28, 2.0, .05, '#e2e8f0', 0, 1.0, -.03); setOpacity(fr, .5); b.add(fr);
    const fm = new THREE.MeshStandardMaterial({ color: RED, emissive: RED, emissiveIntensity: .3 }), fill = mesh(new THREE.BoxGeometry(.2, 1, .08), fm, 0, .5, 0); b.add(fill);
    b.add(box(.56, .045, .05, YEL, 0, lineH, .05));
    const lab = txt ? label(txt, .24, YEL) : null; if (lab) { lab.position.set(0, 2.2, 0); b.add(lab); }
    return { g: b, lab, set(v) { fill.visible = v > .01; fill.scale.y = Math.max(.001, v); fill.position.y = v / 2; } };
  }
  // 한 번 굴리기/쏘기의 r(t): fail = 올라갔다 다시, esc = 가장자리 넘어 계속
  const rollR = (t, tr, r0) => {
    const u = (t - tr.t0) / tr.dur;
    if (u < 0) return { r: r0, on: false };
    if (tr.kind === 'fail') return u > 1 ? { r: r0, on: false, done: true } : { r: r0 + (tr.rm - r0) * Math.sin(Math.PI * u), on: true, u };
    return { r: r0 + (tr.rEnd - r0) * (1 - (1 - Math.min(u, 1)) ** 2) + (u > 1 && tr.fly ? (u - 1) * tr.dur * tr.fly : 0), on: true, u, out: u > 1 };
  };
  const barVal = (t, tries) => { let v = 0; tries.forEach(tr => { if (t > tr.t0 - .55) v = tr.str * ease(seg(t, tr.t0 - .55, tr.t0 - .05)); }); return v; };

  // ── ① 보리가 빨간 공을 위로 던져요 ──
  G[1].add(floor(10, 5, '#fde7c4'));
  const bori1 = animal('bear', '#c68642', 1); bori1.position.set(-1.0, 0, .3); G[1].add(bori1);
  const ball1 = ball(.14, RED); G[1].add(ball1);
  const GR = 4, HAND = V(-.6, 1.0, .5);
  const throws = [{ t0: .6, h: .6, w: '살살' }, { t0: 2.6, h: 1.3, w: '세게' }, { t0: 5.0, h: 2.2, w: '아주 세게!' }].map(o => { const v = Math.sqrt(2 * GR * o.h); return { ...o, v, dur: 2 * v / GR }; });
  const ghosts = throws.map(o => { const m = ball(.14, tmat(RED, .3)); m.position.set(HAND.x + .25 * o.dur / 2, HAND.y + o.h, HAND.z); G[1].add(m); return m; });
  const lWords = throws.map((o, i) => L2(o.w, [.36, .42, .5][i], '#ffffff', -2.0, 2.2, .3, G[1]));
  const lBack = L2('그래도 다시 떨어져요', .4, YEL, 1.0, 3.0, 0, G[1]);
  const s1 = t => {
    let pos = HAND.clone();
    throws.forEach((o, i) => {
      const u = t - o.t0;
      if (u >= 0 && u <= o.dur) pos = V(HAND.x + .25 * u, HAND.y + o.v * u - GR * u * u / 2, HAND.z);
      ghosts[i].visible = t > o.t0 + o.dur / 2;
      lWords[i].visible = t > o.t0 - .4 && t < o.t0 + o.dur + .3 && !nm();
    });
    ball1.position.copy(pos);
    const lifting = throws.some(o => t > o.t0 - .35 && t < o.t0 + .15);
    bori1.userData.armR.rotation.z = lifting ? -2.5 : -.5;
    const apex3 = throws[2].t0 + throws[2].dur / 2;
    bori1.position.y = Math.abs(t - apex3) < .5 ? .12 * Math.abs(Math.sin((t - apex3) * 9)) : 0;
    lBack.visible = t > 7.5 && !nm();
  };

  // ── ② 트램펄린 움푹한 구멍에서 빨간 공 굴리기 ──
  G[2].add(floor(10, 6.4, '#fde7c4'));
  const w2 = mkWell(G[2]); mkFrame(G[2], w2);
  const bowl2 = mkBowl(G[2], .46); bowl2.position.set(0, w2.cy - w2.D + .44, 0);
  const ball2 = ball(.15, RED); G[2].add(ball2);
  const R0 = .7;
  const tries2 = [{ t0: 1.0, str: .45, kind: 'fail', rm: .95, dur: 1.8 }, { t0: 3.8, str: .8, kind: 'fail', rm: 1.7, dur: 2.5 }, { t0: 7.0, str: 1.35, kind: 'esc', rEnd: 2.55, dur: 2.6 }];
  const arrows2 = tries2.map(tr => { const a = arrow(.35 + tr.str * .55, RED, .05); a.rotation.z = Math.PI / 2; G[2].add(a); return a; });
  const bar2 = mkBar(G[2], -2.6, 0, -2.7, 1.1, '빠져나가는 빠르기');
  const bori2 = animal('bear', '#c68642', .85); bori2.position.set(2.2, 0, 3.0); bori2.rotation.y = -.9; G[2].add(bori2);
  const lBackRoll = L2('다시 굴러와요', .38, '#ffffff', .2, 2.5, 0, G[2]), lOut2 = L2('빠져나갔어요!', .44, YEL, 1.6, 2.3, 0, G[2]);
  const s2 = t => {
    let r = R0;
    tries2.forEach(tr => { const o = rollR(t, tr, R0); if (t >= tr.t0) r = o.r; });
    placeBall(ball2, w2, r, .15);
    tries2.forEach((tr, i) => { const a = arrows2[i], on = t > tr.t0 - .55 && t < tr.t0 + .1; a.visible = on; if (on) { const p = w2.surf(R0, .15), L = .35 + tr.str * .55; a.position.set(p.x - L - .2, p.y, 0); } });
    bar2.set(barVal(t, tries2));
    lBackRoll.visible = ((t > 2.0 && t < 2.9) || (t > 5.0 && t < 6.4)) && !nm();
    lOut2.visible = t > 9.3 && !nm();
    bori2.userData.armR.rotation.z = t > 9.3 ? -1.5 - .3 * Math.sin(t * 8) : -.3;
    bar2.lab.visible = !nm();
  };

  // ── ③ 바뀌는 장면: 트램펄린 → 우주, 진보라 공 → 지구, 빨간 공 → 빨간 로켓 ──
  const floor3 = floor(10, 6.4, '#fde7c4'); floor3.material.transparent = true; G[3].add(floor3);
  const w3 = mkWell(G[3]), frame3 = mkFrame(G[3], w3);
  const stars3 = starField(420, 24); stars3.material.transparent = true; G[3].add(stars3);
  const bowl3 = mkBowl(G[3], .46); bowl3.position.set(0, w3.cy - w3.D + .44, 0);
  const earth3 = mkEarth(G[3], .46); earth3.position.copy(bowl3.position);
  const ball3 = ball(.15, tmat(RED, 1)); G[3].add(ball3); placeBall(ball3, w3, R0, .15);
  const rk3 = mkRocket(G[3]);
  const bar3 = mkBar(G[3], -2.6, 0, -2.7, 1.1, '빠져나가는 빠르기');
  const lM1 = L2('● 진보라 공 → 지구', .32, '#c4b5fd', -1.1, 2.55, 0, G[3]), lM2 = L2('● 빨간 공 → 로켓', .32, '#fca5a5', 1.4, 2.0, 0, G[3]);
  const lLeave = L2('지구를 떠나요!', .44, YEL, 1.8, 3.0, 0, G[3]);
  const try3 = { t0: 5.4, str: 1.45, kind: 'esc', rEnd: w3.Rout, dur: 3.4, fly: .55 };
  const s3 = t => {
    const k = ease(seg(t, 1.0, 4.2));
    setBg(k);
    floor3.material.opacity = 1 - k; floor3.visible = k < .99;
    setOpacity(frame3, 1 - k); frame3.visible = k < .99;
    w3.clothM.opacity = .96 - .82 * k; w3.clothM.depthWrite = k < .2;
    stars3.material.opacity = k; stars3.visible = k > .01;
    setOpacity(bowl3, 1 - k); bowl3.visible = k < .99;
    setOpacity(earth3, k); earth3.visible = k > .01; earth3.rotation.y = t * .5; earth3.scale.setScalar(.8 + .2 * k);
    ball3.material.opacity = 1 - k; ball3.visible = k < .99;
    const o = rollR(t, try3, R0);
    if (t < try3.t0) placeRocket(rk3, w3, R0); else { const out = Math.max(0, o.r - w3.Rout); placeRocket(rk3, w3, o.r, out * .9); }
    setOpacity(rk3, k); rk3.visible = k > .01; rk3.userData.flame.material.opacity = .9;
    setFlame(rk3, t > try3.t0 - .1 && t < 12.6, t);
    bar3.set(barVal(t, [try3]));
    bar3.g.visible = t > 4.0; bar3.lab.visible = t > 4.0 && !nm();
    lM1.visible = lM2.visible = t > 2.0 && t < 5.2 && !nm();
    lLeave.visible = t > 8.8 && !nm();
  };

  // ── ④ 느린 로켓은 다시 미끄러져 와요 ──
  const stars4 = starField(420, 24); G[4].add(stars4);
  const w4 = mkWell(G[4]); w4.clothM.opacity = .14; w4.clothM.depthWrite = false;
  const earth4 = mkEarth(G[4], .46); earth4.position.set(0, w4.cy - w4.D + .44, 0);
  const rk4 = mkRocket(G[4]);
  const bar4 = mkBar(G[4], -2.6, 0, -2.7, 1.1, '빠져나가는 빠르기');
  const tries4 = [{ t0: 1.4, str: .7, kind: 'fail', rm: 1.65, dur: 3.0 }, { t0: 6.0, str: 1.45, kind: 'esc', rEnd: w4.Rout, dur: 3.4, fly: .55 }];
  const lFail = L2('모자라요! 다시 와요', .4, '#fca5a5', .4, 2.6, 0, G[4]), lEsc4 = L2('빠져나가요!', .44, YEL, 1.8, 3.0, 0, G[4]);
  const s4 = t => {
    setBg(1);
    earth4.rotation.y = t * .5;
    let r = R0, out = 0;
    tries4.forEach(tr => { if (t >= tr.t0) { const o = rollR(t, tr, R0); r = o.r; out = tr.kind === 'esc' ? Math.max(0, r - w4.Rout) : 0; } });
    placeRocket(rk4, w4, r, out * .9);
    setFlame(rk4, tries4.some(tr => t > tr.t0 - .1 && t < tr.t0 + (tr.kind === 'esc' ? 8 : .9)), t);
    bar4.set(barVal(t, tries4)); bar4.lab.visible = !nm();
    lFail.visible = t > 3.2 && t < 5.4 && !nm(); lEsc4.visible = t > 8.6 && !nm();
  };

  // ── ⑤ 얕은 구멍과 깊은 구멍 ──
  const stars5 = starField(420, 24); G[5].add(stars5);
  const ringsS = [.2, .45, .75, 1.05, 1.45];
  const wL = mkWell(G[5], { cx: -1.9, cy: 1.6, D: .5, a: .6, R: 1.2, Rout: 1.45, rings: ringsS, spokes: 12 });
  const wR = mkWell(G[5], { cx: 1.9, cy: 1.6, D: 1.5, a: .5, R: 1.2, Rout: 1.45, rings: ringsS, spokes: 12 });
  [wL, wR].forEach(w => { w.clothM.opacity = .16; w.clothM.depthWrite = false; });
  const bowlL = mkBowl(G[5], .42); bowlL.position.set(-1.9, wL.cy - wL.D + .4, 0);
  const bowlR = mkBowl(G[5], .2); bowlR.position.set(1.9, wR.cy - wR.D + .2, 0);
  const rL = mkRocket(G[5], .8), rR = mkRocket(G[5], .8);
  const barL = mkBar(G[5], -3.6, .1, -1.0, .6), barR = mkBar(G[5], .05, .1, -1.2, 1.45);
  const RL0 = .62, RR0 = .4;
  const tL = [{ t0: 1.0, str: .9, kind: 'esc', rEnd: wL.Rout, dur: 2.2, fly: .5 }];
  const tR = [{ t0: 1.0, str: .9, kind: 'fail', rm: .85, dur: 2.6 }, { t0: 6.0, str: 1.65, kind: 'esc', rEnd: wR.Rout, dur: 2.6, fly: .5 }];
  const lSame = L2('같은 빠르기', .4, '#ffffff', 0, 3.1, 0, G[5]), lMore = L2('더 빨라야 해요!', .44, YEL, 1.9, 2.9, 0, G[5]);
  const s5 = t => {
    setBg(1);
    let r = RL0, out = 0;
    { const o = rollR(t, tL[0], RL0); r = o.r; out = Math.max(0, r - wL.Rout); }
    placeRocket(rL, wL, r, out * .75); rL.visible = out < 2.6;
    setFlame(rL, t > .9 && t < 6, t);
    let r2 = RR0, out2 = 0;
    tR.forEach(tr => { if (t >= tr.t0) { const o = rollR(t, tr, RR0); r2 = o.r; out2 = tr.kind === 'esc' ? Math.max(0, r2 - wR.Rout) : 0; } });
    placeRocket(rR, wR, r2, out2 * .75);
    setFlame(rR, (t > .9 && t < 1.9) || t > 5.9, t);
    barL.set(barVal(t, tL)); barR.set(barVal(t, tR));
    lSame.visible = t > .8 && t < 4.6 && !nm(); lMore.visible = t > 8.0 && !nm();
  };

  const draw = (t, ph) => {
    G[1].visible = ph === 1; G[2].visible = ph === 2; G[3].visible = ph === 3 || ph === 0; G[4].visible = ph === 4; G[5].visible = ph === 5;
    if (ph === 1) { setBg(0); s1(t); } else if (ph === 2) { setBg(0); s2(t); } else if (ph === 4) s4(t); else if (ph === 5) s5(t); else s3(Math.min(t, 13));
  };
  const at = (w, r, off = .2) => { const p = w.surf(r, off); return [p.x, p.y, p.z]; };
  const bridge = [
    ['🔍 바뀌는 공', at(w3, R0, .25), 2.4, '빨간 공이 같은 자리에서 빨간 로켓으로, 진보라 공은 지구로 바뀌어요', null, { loop: [1.0, 4.6], slow: .5 }],
    ['🔍 빨간 로켓', rk3, 3.2, '빠르기 막대가 노란 선을 넘었어요. 로켓이 움푹한 곳을 넘어 지구를 떠나요', null, { loop: [4.9, 9.8], slow: .5 }],
  ];
  draw.spots = {
    1: [['🔍 아주 세게', ball1, 3.4, '아주 세게 던지면 더 높이 올라가요. 그래도 다시 떨어져요', null, { loop: [4.7, 7.5], slow: .5 }], ['🔍 살살', ball1, 2.6, '살살 던지면 조금만 올라가요', null, { loop: [.3, 2.0], slow: .5 }]],
    2: [['🔍 다시 굴러와요', ball2, 2.8, '세게 굴려도 가장자리까지 못 가면 다시 굴러와요', null, { loop: [3.3, 6.4], slow: .5 }], ['🔍 가장자리 넘기', ball2, 3.0, '아주 세게 굴리니 가장자리를 넘어 빠져나가요', null, { loop: [6.5, 9.9], slow: .5 }]],
    3: bridge, 0: bridge,
    4: [['🔍 모자란 로켓', rk4, 3.0, '빠르기 막대가 노란 선보다 낮으면, 로켓은 다시 미끄러져 와요', null, { loop: [.9, 4.6], slow: .5 }], ['🔍 빠져나가는 로켓', rk4, 3.2, '빠르기 막대가 노란 선을 넘으면, 로켓은 지구를 떠나요', null, { loop: [5.5, 9.8], slow: .5 }]],
    5: [['🔍 깊은 구멍', rR, 3.0, '무겁고 작은 별이 만든 깊은 구멍에서는 같은 빠르기로는 못 빠져나가요', null, { loop: [.6, 3.8], slow: .5 }], ['🔍 더 빠르게', rR, 3.2, '더 빠르게 출발하니 깊은 구멍도 빠져나가요', null, { loop: [5.4, 9.0], slow: .5 }]],
  };
  draw.cam = {
    1: [[5.0, 0], [7.6, -1]], 2: [[3.8, 0], [6.4, -1], [7.2, 1], [9.9, -1]],
    3: [[1.2, 0], [4.6, -1], [5.6, 1], [10, -1]], 0: [[1.2, 0], [4.6, -1], [5.6, 1], [10, -1]],
    4: [[1.6, 0], [4.6, -1], [6.4, 1], [9.8, -1]], 5: [[1.6, 0], [4.0, -1], [6.2, 1], [9.4, -1]],
  };
  return draw;
};
