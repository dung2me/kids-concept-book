// 양자물리 3권 10. 호킹 복사 — 연못가 쌍둥이 비눗방울 → 같은 자리에서 텅 빈 우주의 노란·보라 쌍둥이 알갱이 → 빨간 고리 옆에서 짝이 갈라져 하나가 빠져나와요
// 색 짝: 노란 방울 = 노란 빛 알갱이 / 보라 방울 = 보라 알갱이 / 빨간 점선 고리·검은 블랙홀·주황 빛 고리 = 8편과 같은 그림
LESSONS[9] = {
  scene: 'q3_hawking', law: '블랙홀도 빛날까', title: '쌍둥이 비눗방울과 블랙홀',
  cam: [0, 3.0, 6.6], tgt: [0, .5, 0], fit: 1.1, T: 15,
  story: '지난번엔 전자들이 꽉 차서 별을 버텼지요? 그럼 블랙홀은 정말 아무것도 안 내보낼까요?',
  watch: [
    ['보리가 연못가에서 놀아요. 여기저기서 쌍둥이 비눗방울이 퐁! 생겼다가, 톡! 합쳐져 사라져요.', 11, '🔍 「쌍둥이 방울」을 누르면 방울 둘이 생기고 사라지는 모습이 천천히 되풀이돼요'],
    ['짝꿍 방울을 크게 봐요. 노란 방울과 보라 방울은 언제나 둘이 같이 생기고, 같이 사라져요.', 11, '🔍 「같이 생겨요」를 누르면 둘이 함께 퐁 생기는 순간이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 연못은 텅 빈 우주로, 쌍둥이 방울은 노란·보라 쌍둥이 알갱이로. 텅 빈 우주에서도 짝꿍이 퐁, 톡!', 12, '🔍 「바뀌는 방울」을 누르면 방울이 알갱이로 바뀌는 순간이 천천히 되풀이돼요'],
    ['지난번 블랙홀의 빨간 고리 바로 옆에서 짝꿍이 생기면? 보라는 안으로 쏙, 노랑은 밖으로 날아가요. 다시는 못 만나요!', 13, '🔍 「갈라지는 짝꿍」을 누르면 짝이 갈라지는 순간이 천천히 되풀이돼요'],
    ['그래서 블랙홀은 아주아주 조금 빛나요. 아주아주 오래오래 지나면 조금씩 작아져요.', 12, '🔍 「작아지는 블랙홀」을 누르면 블랙홀이 조금씩 작아지는 모습이 되풀이돼요'],
  ],
  q: '연못가 쌍둥이 비눗방울은 어떻게 생겼나요?',
  choices: [['👯', '둘이 같이 생겨요!'], ['🫧', '하나씩 따로 생겨요!'], ['🚫', '아무것도 안 생겨요!']], answer: 0,
  hint: '노란 방울과 보라 방울을 크게 봤지요? 언제나 둘이 함께 퐁 생겼어요.',
  q2: '빨간 고리 옆에서 갈라진 노란·보라 알갱이는?',
  choices2: [['✨', '하나만 빠져나와요!'], ['🕳️', '둘 다 안으로 쏙 들어가요!'], ['🧊', '둘 다 그대로 멈춰요!']], answer2: 0,
  hint2: '보라 알갱이는 안으로 쏙, 노란 알갱이는 밖으로 날아갔어요.',
  kid: '짝꿍 하나가 빠져나와서 블랙홀이 아주 조금 빛나요!',
  name: { term: '호킹 복사', kid: '블랙홀의 아주 작은 빛', what: '블랙홀도 빨간 고리 바로 옆에서 아주아주 조금 빛을 내요. 그래서 아주아주 오래 지나면 조금씩 작아져요.' },
  habit: '비눗방울 놀이를 할 때는 눈에 들어가지 않게 바람을 등지고 불어요.',
  adult: {
    core: '호킹 복사: 양자 효과 때문에 블랙홀이 사건의 지평선 근처에서 아주 약한 빛(열복사)을 내는 현상. 스티븐 호킹이 1974년에 이론으로 밝혔다.',
    cond: ['"가상 입자 쌍이 생겨 하나는 빠지고 하나는 빠져나온다"는 호킹이 직접 쓴 대중적 비유이며, 실제 계산은 굽은 시공간의 양자장론으로 하고 그림과 다르다.', '블랙홀이 작을수록 더 뜨겁고 밝다. 해 질량 블랙홀은 온도가 약 60 나노켈빈이라 우주 배경 복사(약 2.7 K)보다 훨씬 차가워 아직 관측된 적이 없다.', '빛을 내는 만큼 질량을 잃어 아주 천천히 작아진다(블랙홀 증발).'],
    life: '텅 빈 공간도 완전히 조용하지 않다(양자 요동). 가까이 놓은 두 금속판이 서로 끌리는 카시미르 효과로 실험실에서도 확인된다.',
    map: '노란 방울·알갱이 = 빠져나오는 빛(복사), 보라 방울·알갱이 = 안으로 떨어지는 짝, 빨간 점선 고리 = 사건의 지평선',
    more: '해 질량 블랙홀이 모두 증발하려면 약 10^67년이 걸린다. 우주의 나이(약 138억 년, 10^10년)보다 상상할 수 없을 만큼 길다.',
  },
};

SCENES.q3_hawking = (g, ctx) => {
  const YEL = '#fde047', PUR = '#8b5cf6', SKY = '#93c5fd', RED = '#ef4444', ORANGE = '#fb923c', HOLE = '#111827';
  const DAY = new THREE.Color(BOOK.sceneBg), SPACE = new THREE.Color('#0b1026'), BGT = new THREE.Color();
  const nm = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const hsh = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const L2 = (txt, sz, col, x, y, z) => { const l = label(txt, sz * 1.2, col); l.position.set(x, y, z); l.visible = false; g.add(l); return l; };

  // ── 연못가 (생활 장면) ──
  const pond = new THREE.Group(); g.add(pond);
  pond.add(box(10, .1, 6.4, '#a7d98b', 0, -.05, 0));
  pond.add(cyl(2.4, 2.4, .04, '#60a5fa', .3, .02, -.2));
  for (const [x, z] of [[-1.9, -1.3], [2.5, -1.2], [2.6, .9], [-1.7, 1.1]]) for (let q = 0; q < 3; q++) pond.add(cyl(.025, .03, .7 + .2 * q, '#4d7c0f', x + q * .09, .35 + .1 * q, z + q * .05));
  const bear = animal('bear', '#c68642', .95); bear.position.set(-2.1, 0, 1.9); bear.rotation.y = .6; pond.add(bear);
  const wand = new THREE.Group(); wand.add(cyl(.02, .02, .5, '#f472b6', 0, .25, 0), mesh(new THREE.TorusGeometry(.09, .018, 8, 20), '#f472b6', 0, .55, 0));
  wand.position.set(.1, -.15, .05); bear.userData.armR.add(wand);

  // ── 우주 ──
  const stars = starField(320, 22); stars.material.transparent = true; g.add(stars);
  const fy = r => Math.max(-.9, -.35 / Math.max(r, .05));
  const R = 1.1;
  const bh = new THREE.Group(); bh.position.y = .5; g.add(bh);
  const gridM = new THREE.LineBasicMaterial({ color: SKY, transparent: true, opacity: .5 });
  for (let r = .55; r <= 3.7; r += .45) { const pts = []; for (let a = 0; a <= 64; a++) { const th = a / 64 * Math.PI * 2; pts.push(V(r * Math.cos(th), fy(r), r * Math.sin(th))); } bh.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridM)); }
  for (let k = 0; k < 16; k++) { const th = k / 16 * Math.PI * 2, pts = []; for (let r = .45; r <= 3.7; r += .1) pts.push(V(r * Math.cos(th), fy(r), r * Math.sin(th))); bh.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridM)); }
  const core = new THREE.Group(); core.position.y = -.62; bh.add(core);   // 작아질 때 함께 줄어드는 부분
  const hole = mesh(new THREE.SphereGeometry(.4, 32, 20), new THREE.MeshBasicMaterial({ color: HOLE }), 0, 0, 0); core.add(hole);
  const disk = mesh(new THREE.TorusGeometry(.64, .035, 10, 64), new THREE.MeshBasicMaterial({ color: ORANGE }), 0, 0, 0); disk.rotation.x = Math.PI / 2; core.add(disk);
  const ringY = fy(R) + .04 + .62;
  const dashM = new THREE.MeshBasicMaterial({ color: RED }), dashG = new THREE.BoxGeometry(.05, .05, .11);
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, d = new THREE.Mesh(dashG, dashM); d.position.set(R * Math.cos(a), ringY, R * Math.sin(a)); d.rotation.y = -a; core.add(d); }
  const haloM = new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: 0, depthWrite: false });
  const halo = mesh(new THREE.TorusGeometry(R + .08, .13, 10, 64), haloM, 0, ringY, 0); halo.rotation.x = Math.PI / 2; core.add(halo);
  const P = (r, a, s = 1) => V(r * s * Math.cos(a), fy(r * s) + .15, r * s * Math.sin(a));   // bh 안 좌표

  // ── 쌍둥이 방울 / 알갱이 ──
  const bubM = [tmat(YEL, .55), tmat(PUR, .55)];
  const parM = [new THREE.MeshBasicMaterial({ color: YEL, transparent: true }), new THREE.MeshBasicMaterial({ color: PUR, transparent: true })];
  const hlM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8 });
  const NS = 7;
  const slots = Array.from({ length: NS }, (_, j) => {
    const r = j === 0 ? .26 : .18;
    const mk = i => {
      const bub = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), bubM[i]);
      const hl = new THREE.Mesh(new THREE.SphereGeometry(r * .22, 8, 6), hlM); hl.position.set(-r * .4, r * .45, r * .6); bub.add(hl);
      const par = new THREE.Mesh(new THREE.SphereGeometry(r * .55, 14, 10), parM[i]); g.add(bub, par); return { bub, par };
    };
    const flash = new THREE.Mesh(new THREE.SphereGeometry(r * .9, 14, 10), new THREE.MeshBasicMaterial({ color: '#fffbeb', transparent: true, depthWrite: false })); g.add(flash);
    return { a: mk(0), b: mk(1), flash };
  });
  const _d = V();
  function placePair(s, c, ang, sep, sc, k) {
    _d.set(Math.cos(ang), .25, Math.sin(ang)).normalize().multiplyScalar(sep);
    const pa = c.clone().add(_d), pb = c.clone().sub(_d);
    for (const [o, p] of [[s.a, pa], [s.b, pb]]) {
      o.bub.position.copy(p); o.par.position.copy(p);
      o.bub.scale.setScalar(Math.max(.001, sc)); o.par.scale.setScalar(Math.max(.001, sc));
      o.bub.visible = k < .99 && sc > .01; o.par.visible = k > .01 && sc > .01;
    }
  }
  const hidePair = s => { s.a.bub.visible = s.a.par.visible = s.b.bub.visible = s.b.par.visible = s.flash.visible = false; };
  function lifePair(s, c, ang, u, k, maxSep, big = 1) {
    if (u < 0 || u > 1.18) { hidePair(s); return; }
    if (u <= 1) { placePair(s, c, ang, maxSep * Math.sin(Math.PI * u), big * ease(u / .12), k); s.flash.visible = false; }
    else { hidePair(s); const f = (u - 1) / .18; s.flash.visible = true; s.flash.position.copy(c); s.flash.scale.setScalar(big * (.6 + 1.6 * f)); s.flash.material.opacity = .85 * (1 - f); }
  }
  const cyc = (t, j, n, C, L) => { const tt = t - j * C / n; if (tt < 0) return { u: -1, idx: -1 }; const idx = Math.floor(tt / C); return { u: (tt - idx * C) / L, idx }; };
  const C0 = V(.3, 1.05, .9);                     // 0번 짝꿍은 늘 같은 자리(돋보기용)
  function pondLayout(j, idx) {
    if (j === 0) return { c: C0.clone(), ang: .1 };
    const n = j * 31 + idx * 7;
    return { c: V(.3 + (hsh(n) - .5) * 3.8, .55 + hsh(n + 1) * 1.3, -.4 + (hsh(n + 2) - .5) * 2.6), ang: hsh(n + 3) * Math.PI * 2 };
  }
  function drawPairs(t, k, C = 3.2, L = 2.4) {
    bubM.forEach(m => m.opacity = .55 * (1 - k)); hlM.opacity = .8 * (1 - k); parM.forEach(m => m.opacity = k);
    slots.forEach((s, j) => { const { u, idx } = cyc(t, j, NS, C, L), { c, ang } = pondLayout(j, idx); lifePair(s, c, ang, u, k, j === 0 ? .42 : .3, j === 0 ? 1.25 : 1); });
    return cyc(t, 0, NS, C, L).u;
  }
  const FAR = [V(-3.4, 1.7, -1.4), V(3.4, 1.9, -1.2), V(3.1, .9, 1.6)];   // 블랙홀에서 멀리: 다시 만나 톡
  function drawFar(t) {
    bubM.forEach(m => m.opacity = 0); hlM.opacity = 0; parM.forEach(m => m.opacity = 1);
    slots.forEach((s, j) => { if (j < 1 || j > 3) { hidePair(s); return; } const { u, idx } = cyc(t, j - 1, 3, 3.6, 2.6); lifePair(s, FAR[j - 1], 1.2 + idx, u, 1, .3); });
  }

  // ── 고리 옆 짝꿍(갈라지는 것) ──
  const evY = mesh(new THREE.SphereGeometry(.14, 16, 12), emat(YEL, .9)), evP = mesh(new THREE.SphereGeometry(.14, 16, 12), emat(PUR, .7)); bh.add(evY, evP);
  const evF = mesh(new THREE.SphereGeometry(.16, 14, 10), new THREE.MeshBasicMaterial({ color: '#fffbeb', transparent: true, depthWrite: false })); bh.add(evF);
  const trail = [0, 1, 2].map(i => { const m = mesh(new THREE.SphereGeometry(.09 - i * .02, 10, 8), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: .5 - i * .13 })); bh.add(m); return m; });
  const evC = V(); let evAng = 2.4;
  const EVENTS = [{ t0: 1.0, a: 2.4 }, { t0: 6.6, a: .5 }];
  const yR = tt => tt < .5 ? R + .05 : tt < 1.3 ? R + .05 + .3 * ease(seg(tt, .5, 1.3)) : R + .35 + 2.9 * Math.pow(seg(tt, 1.3, 4.2), 1.3);
  function event(tt, a, s = 1) {   // tt: 짝꿍이 생긴 뒤 시간
    evAng = a; evC.copy(bh.localToWorld(P(R, a, s)));
    if (tt < 0 || tt > 4.3) { evY.visible = evP.visible = evF.visible = false; trail.forEach(m => m.visible = false); return false; }
    const grow = ease(tt / .4);
    evY.visible = true; evY.position.copy(P(yR(tt), a, s)); evY.scale.setScalar(Math.max(.01, grow * (1 - seg(tt, 3.5, 4.3))));
    const pr = tt < .5 ? R - .05 : tt < 1.3 ? R - .05 - .3 * ease(seg(tt, .5, 1.3)) : R - .35 - .65 * ease(seg(tt, 1.3, 2.6));
    evP.visible = tt < 2.7; evP.position.copy(P(pr, a, s)); evP.scale.setScalar(Math.max(.01, grow * (1 - seg(tt, 2.0, 2.7))));
    evF.visible = tt < .6; evF.position.copy(P(R, a, s)); evF.scale.setScalar(.6 + 2 * tt); evF.material.opacity = .8 * (1 - tt / .6);
    trail.forEach((m, i) => { m.visible = tt > 1.5 && tt < 4; m.position.copy(P(yR(tt - .16 * (i + 1)), a, s)); });
    return true;
  }
  // 아주 조금 빛나기: 고리에서 여기저기 노란 알갱이가 가끔 빠져나와요
  const escY = Array.from({ length: 6 }, () => { const m = mesh(new THREE.SphereGeometry(.1, 12, 8), emat(YEL, .9)); bh.add(m); return m; });
  const escP = Array.from({ length: 6 }, () => { const m = mesh(new THREE.SphereGeometry(.09, 12, 8), emat(PUR, .7)); bh.add(m); return m; });
  function glow(t, s) {
    escY.forEach((m, i) => {
      const { u, idx } = cyc(t, i, 6, 3.0, 2.4), a = hsh(i * 9 + idx * 5) * Math.PI * 2, p = escP[i];
      m.visible = p.visible = false; if (u < 0 || u > 1) return;
      m.visible = true; m.position.copy(P(R + .05 + 3.2 * Math.pow(u, 1.3), a, s)); m.scale.setScalar(Math.max(.01, ease(u / .12) * (1 - seg(u, .8, 1))));
      p.visible = u < .45; p.position.copy(P(R - .05 - .6 * ease(u / .45), a, s)); p.scale.setScalar(Math.max(.01, 1 - seg(u, .3, .45)));
    });
  }
  const hideEsc = () => { escY.forEach(m => m.visible = false); escP.forEach(m => m.visible = false); };

  // 라벨 (한 화면 2개 이하)
  const lPop = L2('퐁! 생겨요', .4, YEL, 0, 0, 0), lTok = L2('톡! 사라져요', .4, '#c4b5fd', 0, 0, 0);
  const lTogether = L2('언제나 둘이 같이!', .4, '#fde047', .3, 2.75, .9);
  const lM1 = L2('● 노란 방울 → 노란 알갱이', .34, YEL, .2, 2.7, 0), lM2 = L2('● 보라 방울 → 보라 알갱이', .34, '#c4b5fd', .2, 2.25, 0);
  const lEmpty = L2('텅 빈 우주에서도 퐁, 톡!', .38, '#bfdbfe', .2, 2.6, 0);
  const lRing = L2('● 빨간 고리', .36, '#fca5a5', 0, 1.2, 1.4);
  const lSplit = L2('짝꿍이 갈라져요', .3, '#fde047', 0, 0, 0), lIn = L2('보라는 안으로 쏙', .28, '#c4b5fd', 0, 0, 0), lOut = L2('노랑은 밖으로!', .28, YEL, 0, 0, 0);
  const lGlow = L2('아주 조금 빛나요', .4, YEL, 0, 1.9, 0), lLong = L2('아주아주 오래 지나면…', .38, '#bfdbfe', 0, 1.9, 0), lSmall = L2('조금씩 작아져요', .4, '#fde047', 0, 1.9, 0);
  const allLabels = [lPop, lTok, lTogether, lM1, lM2, lEmpty, lRing, lSplit, lIn, lOut, lGlow, lLong, lSmall];
  const say = (l, on) => { l.visible = on && !nm(); };
  const at = (l, v, dx, dy, dz) => l.position.set(v.x + dx, v.y + dy, v.z + dz);

  function world(k, t, showBH) {
    ctx.bg(BGT.copy(DAY).lerp(SPACE, k));
    const kr = 1 - k; pond.visible = kr > .01; if (pond.visible) setOpacity(pond, kr);
    stars.visible = k > .01; stars.material.opacity = k;
    bh.visible = showBH;
    bear.userData.armR.rotation.z = -1.1 - .35 * Math.sin(t * 3); waddle(bear, t, .3);
  }
  function hideEv() { evY.visible = evP.visible = evF.visible = false; trail.forEach(m => m.visible = false); hideEsc(); }

  function s1(t) {
    world(0, t, false);
    const u = drawPairs(t, 0);
    at(lPop, C0, 0, .75, 0); at(lTok, C0, 0, .75, 0);
    say(lPop, u >= 0 && u < .35); say(lTok, u > .85 && u < 1.18);
  }
  const C2 = V(.3, 1.3, 1.0);
  function s2(t) {
    world(0, t, false);
    drawPairs(t + 1.6, 0); hidePair(slots[0]);
    const u = cyc(t, 0, 1, 4.5, 3.6).u;
    lifePair(slots[0], C2, .1, u, 0, .7, 2.0);
    at(lPop, C2, 0, 1.0, 0); at(lTok, C2, 0, 1.0, 0);
    say(lPop, u >= 0 && u < .3); say(lTok, u > .85 && u < 1.18); say(lTogether, u >= .3 && u <= .85);
  }
  function s3(t) {
    const k = ease(seg(t, 2, 6)); world(k, t, false);
    drawPairs(t, k);
    say(lM1, t > 2.5 && t < 7.6); say(lM2, t > 3.2 && t < 7.6); say(lEmpty, t > 8 && t < 11.8);
  }
  function s4(t) {
    world(1, t, true); core.scale.setScalar(1); haloM.opacity = 0; drawFar(t);
    let tt = -1, a = EVENTS[0].a;
    for (const e of EVENTS) if (t >= e.t0 - .01 && t < e.t0 + 4.5) { tt = t - e.t0; a = e.a; }
    if (tt < 0) a = t > EVENTS[0].t0 ? EVENTS[1].a : EVENTS[0].a;
    event(tt, a);
    say(lRing, t < 1); 
    const w = V(evC.x, evC.y, evC.z), lw = g.worldToLocal(w.clone());
    at(lSplit, lw, 0, .5, 0); say(lSplit, tt >= .3 && tt < 1.4);
    if (tt >= 1.4 && tt < 3.6) { const yo = g.worldToLocal(bh.localToWorld(evY.position.clone())); at(lOut, yo, 0, .42, 0); const po = g.worldToLocal(bh.localToWorld(evP.position.clone())); at(lIn, po, .2, -.42, .35); say(lOut, true); say(lIn, tt < 2.8); }
  }
  function s5(t) {
    world(1, t, true); drawFar(t);
    const s = 1 - .38 * ease(seg(t, 6, 11)); core.scale.setScalar(s);
    haloM.opacity = .14 + .08 * Math.sin(t * 3);
    glow(t, s); evC.copy(bh.localToWorld(P(R, .4, s)));
    say(lGlow, t > 1 && t < 5.5); say(lLong, t > 5.6 && t < 8.4); say(lSmall, t > 8.4 && t < 11.8);
  }
  const draw = (t, ph) => {
    allLabels.forEach(l => l.visible = false); hideEv(); core.scale.setScalar(1); haloM.opacity = 0;
    if (ph === 1) return s1(t);
    if (ph === 2) return s2(t);
    if (ph === 3) return s3(t);
    if (ph === 4) return s4(t);
    if (ph === 5) return s5(t);
    if (t < 8) return s3(t);          // 요약: 방울 → 알갱이로 바뀌기
    s4(t - 8);                         // 그다음 고리 옆 짝꿍이 갈라져요
  };
  const evPt = () => evC.clone();
  const evYW = () => bh.localToWorld(evY.position.clone());
  const c0W = () => g.localToWorld(C0.clone()), c2W = () => g.localToWorld(C2.clone());
  draw.spots = {
    1: [['🔍 쌍둥이 방울', c0W, 2.4, '노란 방울과 보라 방울이 같이 퐁 생기고, 같이 톡 사라져요', null, { loop: [3.1, 6.0], slow: .5 }]],
    2: [['🔍 같이 생겨요', c2W, 3.0, '둘은 언제나 같이 생겨요', null, { loop: [4.4, 6.0], slow: .5 }], ['🔍 같이 사라져요', c2W, 3.0, '둘은 다시 만나서 같이 톡 사라져요', null, { loop: [7.4, 9.9], slow: .5 }]],
    3: [['🔍 바뀌는 방울', c0W, 2.6, '노란·보라 방울이 같은 자리에서 노란·보라 알갱이로 바뀌어요', null, { loop: [3.0, 6.0], slow: .5 }], ['🔍 우주의 짝꿍', c0W, 2.6, '텅 빈 우주에서도 짝꿍이 퐁 생겼다 톡 사라져요', null, { loop: [6.3, 9.0], slow: .5 }]],
    4: [['🔍 갈라지는 짝꿍', evPt, 3.2, '빨간 고리 옆에서 생긴 짝꿍은 갈라져서 다시 못 만나요', null, { loop: [.8, 3.4], slow: .5 }], ['🔍 날아가는 빛', evYW, 3.8, '노란 알갱이는 밖으로 날아가요. 이게 블랙홀의 아주 작은 빛이에요', null, { loop: [2.2, 5.0], slow: .5 }]],
    5: [['🔍 빠져나오는 빛', evPt, 3.2, '고리 여기저기서 노란 알갱이가 가끔 빠져나와요', null, { loop: [0, 3.0], slow: .5 }], ['🔍 작아지는 블랙홀', hole, 3.4, '아주아주 오래 지나면 블랙홀이 조금씩 작아져요', null, { loop: [6, 11.6], slow: .5 }]],
    0: [['🔍 바뀌는 방울', c0W, 2.6, '방울이 같은 자리에서 알갱이로 바뀌어요', null, { loop: [3.0, 6.0], slow: .5 }], ['🔍 갈라지는 짝꿍', evPt, 3.2, '빨간 고리 옆에서는 하나만 빠져나와요', null, { loop: [8.8, 11.4], slow: .5 }]],
  };
  draw.cam = { 1: [[3.0, 0], [6.2, -1]], 2: [[.8, 0], [10.2, -1]], 3: [[2.6, 0], [7.2, -1]], 4: [[.8, 0], [3.0, 1], [5.4, -1], [6.4, 0], [8.8, 1], [11.6, -1]], 5: [[1, 0], [4.6, -1], [6.4, 1], [11.6, -1]], 0: [[2.6, 0], [7, -1], [8.8, 1], [13.6, -1]] };
  return draw;
};
