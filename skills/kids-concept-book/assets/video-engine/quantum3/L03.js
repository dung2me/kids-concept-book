// 양자물리 3권 3. 초임계 — 놀이터 소식 1→2→4→8 → 같은 자리에서 친구가 초록 원자로, 노란 소식이 회색 알갱이로 → 원자가 아주 많이 모이면 점점 많이·빨리 → 딱 충분(하나씩) vs 아주 많이(점점 많이)
// 색 짝: 친구 = 초록 원자 #65a30d / 노란 소식 = 회색 알갱이 #94a3b8 / 주황 친구 수 막대 #fb923c (원자 장면에서도 같은 막대) / 놀이터 풀밭 → 연보라 원자 마당 #ddd6fe
LESSONS[2] = {
  scene: 'q3_superK', law: '점점 많아져요', title: '놀이터 소식과 원자',
  cam: [0, 3.7, 4.3], tgt: [0, .35, -.55], fit: 1.38, T: 13,
  story: '지난번엔 딱 충분한 양이 있어야 끝까지 이어졌지요? 그보다 훨씬 많이 모이면 어떻게 될까요? 놀이터에 아이스크림 차가 왔어요!',
  watch: [
    ['아이스크림 차가 왔어요! 보리가 소식을 듣고 두 친구에게 알려 줘요.', 10, '🔍 「보리 소식」을 누르면 소식을 듣고 폴짝 뛰는 순간이 천천히 되풀이돼요'],
    ['두 친구가 또 둘씩, 넷이 또 둘씩! 1명, 2명, 4명, 8명. 주황 막대가 점점 빨리 길어져요.', 11, '🔍 「친구 수 막대」를 누르면 막대가 길어지는 모습이 천천히 되풀이돼요'],
    ['친구들이 그 자리에서 초록 원자로 바뀌어요. 노란 소식은 회색 알갱이가 돼요!', 12, '🔍 「바뀌는 친구」를 누르면 친구가 원자로 바뀌는 순간이 천천히 되풀이돼요'],
    ['초록 원자가 아주 많이 모이면, 하나가 쪼개지며 둘을 깨우고, 둘이 넷을, 넷이 여덟을! 점점 빨라져요.', 11, '🔍 「쪼개지는 원자」를 누르면 원자가 둘로 쪼개지는 순간이 천천히 되풀이돼요'],
    ['딱 충분하면 하나씩 꾸준히 이어지고, 아주 많이 모이면 점점 많아져요.', 14, '🔍 「하나씩」과 「점점 많이」를 눌러 두 가지를 비교해 봐요'],
  ],
  q: '소식을 들은 친구는 어떻게 늘었나요?',
  choices: [['✌️', '두 배씩 늘었어요!'], ['🐢', '한 명씩만 늘었어요!'], ['😴', '아무도 안 들었어요!']], answer: 0,
  hint: '1명, 2명, 4명, 8명! 한 친구가 두 친구에게 알려 줬지요?',
  q2: '초록 원자가 아주 많이 모이면?',
  choices2: [['📈', '점점 많이 쪼개져요!'], ['🛑', '하나만 쪼개고 멈춰요!'], ['💤', '모두 잠들어 버려요!']], answer2: 0,
  hint2: '쪼개진 원자가 회색 알갱이 두 개로 두 원자를 깨워요. 주황 막대가 점점 빨리 길어졌지요?',
  kid: '하나가 둘을, 둘이 넷을!',
  name: { term: '초임계', kid: '점점 많아져요', what: '딱 충분한 양보다 훨씬 많이 모이면, 쪼개지기가 1, 2, 4, 8처럼 점점 많아지고 빨라져요. 그래서 어른들이 아주아주 조심해요.' },
  habit: '들은 소식은 맞는지 확인하고 전해요. 틀린 소식도 점점 많이 퍼져요!',
  adult: {
    core: '초임계(원자력): 연쇄 반응에서 다음 세대 반응 수가 앞 세대보다 많아져(k > 1) 반응이 점점 빨리 늘어나는 상태.',
    cond: ['임계 질량보다 많이, 또는 더 촘촘하게(압축) 모일 때 생긴다.', '세대 사이 시간이 아주 짧아(빠른 중성자 약 10 나노초) 순식간에 커진다. 핵무기는 이를 순간적으로 만드는 것이며 핵확산금지조약(NPT)으로 관리한다.', '원자력 발전소는 제어봉으로 k ≈ 1(임계)을 유지한다(→ 4편).'],
    life: '"초임계 rTG 오메가3", "초임계 추출"의 초임계는 다른 뜻이다. 물질은 어떤 온도·압력(임계점)을 넘으면 기체도 액체도 아닌 "초임계 유체"가 된다. 이산화탄소는 약 31°C, 약 7.4 MPa(약 73기압)를 넘으면 초임계 유체가 되어 기름을 잘 녹여 내므로, 생선 기름을 높은 열이나 유기 용매 없이 뽑을 때 쓴다. 디카페인 커피의 카페인을 뺄 때도 쓴다. rTG는 추출 방식이 아니라 오메가3를 다시 중성지방 형태로 묶은 것(re-esterified triglyceride)이라는 뜻이다. 두 분야 모두 "임계(critical) = 성질이 바뀌는 경계"라는 같은 낱말을 쓸 뿐, 원자력과는 관계없다.',
    map: '친구 = 우라늄-235 원자핵, 노란 소식 = 중성자, 주황 막대 = 세대별 핵분열 수',
    more: '1→2→4→8 그림은 k = 2인 이상적인 경우다. k = 1이면 일정하게 유지(임계, 5장면의 "하나씩"), k < 1이면 꺼진다(미임계).',
  },
};

SCENES.q3_superK = (g, ctx) => {
  const GREEN = '#65a30d', LIME = '#bef264', GREY = '#94a3b8', YEL = '#fde047', ORANGE = '#fb923c', LILAC = '#ddd6fe', GRASS = '#bbf7d0';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const NO = 1e9, PATH = [0, 1, 2, 5]; // 딱 충분할 때 이어지는 길
  const SP = [0, 1.8, .95, .48];
  const pos = (gn, i) => V(-1.8 + gn * 1.2, 0, (i - ((1 << gn) - 1) / 2) * SP[gn]);
  const idx = (gn, i) => (1 << gn) - 1 + i;
  const matsOf = o => { const s = new Set(); o.traverse(m => { if (m.material) s.add(m.material); }); return [...s]; };
  const fadeM = (l, k) => l.forEach(m => { m.transparent = k < .999; m.opacity = k; m.depthWrite = k > .5; });
  const cY = new THREE.Color(YEL), cG = new THREE.Color(GREY);
  const flashG = new THREE.SphereGeometry(.12, 12, 8), flashM = new THREE.MeshBasicMaterial({ color: YEL, transparent: true, depthWrite: false });
  const fl = (o, t, t0, p, s = 1) => { const a = t - t0; o.visible = a >= 0 && a < .4; if (o.visible) { o.position.copy(p); o.scale.setScalar(s * (1 + 2.2 * a)); o.material.opacity = 1 - a / .4; } };

  // ── 바닥: 놀이터 풀밭 → 연보라 원자 마당 ──
  const grass = box(7.4, .1, 5.6, GRASS, -.3, -.05, -.3); g.add(grass); const grassM = matsOf(grass);
  const yard = mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshStandardMaterial({ color: LILAC, transparent: true }), 0, .012, -.3);
  yard.rotation.x = -Math.PI / 2; yard.scale.set(3.3, 2.9, 1); g.add(yard);

  // ── 아이스크림 차 ──
  const truck = new THREE.Group();
  const cone = mesh(new THREE.ConeGeometry(.13, .32, 14), '#d6a76a', 0, .9, 0); cone.rotation.x = Math.PI;
  truck.add(box(.95, .5, .5, '#f9a8d4', 0, .38, 0), box(.36, .36, .5, '#ffffff', .64, .3, 0), cone, ball(.15, '#fca5a5', 0, 1.1, 0));
  for (const [x, z] of [[-.3, .26], [.4, .26], [-.3, -.26], [.4, -.26]]) { const w = cyl(.11, .11, .07, '#1f2937', x, .11, z); w.rotation.x = Math.PI / 2; truck.add(w); }
  truck.position.set(-2.75, 0, -1.6); truck.rotation.y = .5; g.add(truck); const truckM = matsOf(truck);

  // ── 친구들(트리 모양) · 원자 · 알갱이 ──
  const KINDS = [['rabbit', '#f5f5f4'], ['pig', '#f9a8d4'], ['cat', '#fbbf24'], ['dog', '#e7c08a']];
  const nodes = [];
  for (let gn = 0; gn < 4; gn++) for (let i = 0; i < (1 << gn); i++) nodes.push({ gn, i, p: pos(gn, i) });
  nodes.forEach((n, k) => {
    const [kd, c] = k === 0 ? ['bear', '#c68642'] : KINDS[(k - 1) % 4];
    n.a = animal(kd, c, k === 0 ? .5 : .42); n.a.position.copy(n.p); n.a.rotation.y = .2; g.add(n.a); n.am = matsOf(n.a);
    n.mark = ball(.075, emat(YEL, .8)); g.add(n.mark);
    n.at = new THREE.Group(); n.whole = critter(.2, GREEN, { squash: 1 }); n.h = [ball(.14, LIME), ball(.14, LIME)];
    n.at.add(n.whole, ...n.h); n.at.position.copy(n.p).add(V(0, .24, 0)); g.add(n.at); n.atm = matsOf(n.at);
    n.fx = new THREE.Mesh(flashG, flashM.clone()); n.fx.visible = false; g.add(n.fx);
    n.pc = [0, 1].map(() => { const b = ball(.07, emat(YEL, .8)); g.add(b); return b; });
  });
  const st = ball(.08, emat(YEL, .8)); g.add(st); // 처음 소식 / 처음 알갱이

  // ── 주황 친구 수 막대 (원자 장면에서도 같은 막대) ──
  const barM = mat(ORANGE), BZ = -2.6;
  const bars = [0, 1, 2, 3].map(gn => { const b = box(.5, 1, .3, barM, pos(gn, 0).x, .5, BZ); g.add(b); return b; });
  const numD = [1, 2, 4, 8].map(v => { const l = label(String(v), .34, '#fff'); g.add(l); return l; });
  const num1 = [0, 1, 2, 3].map(() => { const l = label('1', .34, '#fff'); g.add(l); return l; });
  const barLab = label('● 친구 수', .32, '#fdba74'); barLab.position.set(2.55, .25, BZ); g.add(barLab);

  // ── 글 ──
  const sayL = label('아이스크림 차 왔어!', .4, YEL), grow = label('점점 많아져요!', .44, '#fdba74'), fast = label('점점 빨라져요!', .44, '#fdba74');
  const lf = label('● 친구 = 초록 원자', .36, '#86efac'), ln = label('● 소식 = 회색 알갱이', .36, '#e2e8f0');
  const lj = label('딱 충분: 하나씩', .4, '#c4b5fd'), lm = label('아주 많이: 점점 많이!', .4, '#fdba74');
  sayL.position.set(-1.2, 1.45, 0); grow.position.set(0, 2.4, -.6); fast.position.set(0, 2.4, -.6);
  lf.position.set(-.9, 2.35, -.6); ln.position.set(-.9, 1.85, -.6); lj.position.set(-.3, 2.4, -.6); lm.position.set(-.3, 2.4, -.6);
  const tops = [sayL, grow, fast, lf, ln, lj, lm]; g.add(...tops);

  // 놀이터(0) ↔ 원자 마당(1)
  const look = k => {
    const ka = 1 - k;
    nodes.forEach(n => {
      n.a.visible = ka > .01; if (n.a.visible) fadeM(n.am, ka);
      n.at.visible = k > .01; if (n.at.visible) { fadeM(n.atm, k); n.at.scale.setScalar(.55 + .45 * k); }
    });
    grass.visible = ka > .01; fadeM(grassM, ka); yard.visible = k > .01; yard.material.opacity = k;
  };

  const hitT = (n, T, single) => single ? (PATH[n.gn] === n.i ? T[n.gn] : NO) : T[n.gn];
  const arc = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, h * Math.sin(Math.PI * u), 0));
  // 소식(노랑) 또는 알갱이(회색)가 퍼져요. T = 세대별 받는 시각
  function run(t, T, single, news) {
    const Y0 = news ? .62 : .24, col = news ? cY : cG;
    nodes.forEach(n => {
      const th = hitT(n, T, single), hit = t >= th;
      if (news) {
        const u = clamp((t - th) / .5, 0, 1);
        n.a.position.y = hit ? .28 * Math.sin(Math.PI * u) : 0;
        n.mark.visible = hit; n.mark.material.color.copy(cY); n.mark.material.emissive.copy(cY); n.mark.material.emissiveIntensity = .8;
        n.mark.position.copy(n.p).add(V(0, .82 + .04 * Math.sin(t * 5 + n.i), 0)); n.mark.scale.setScalar(.4 + .6 * ease(u * 2));
        n.whole.visible = true; n.h.forEach(h => h.visible = false); n.fx.visible = false;
      } else {
        n.a.position.y = 0; n.mark.visible = false;
        const u = clamp((t - th) / .6, 0, 1);
        n.whole.visible = !hit; n.h.forEach((h, k) => { h.visible = hit; h.position.set(0, 0, (k ? 1 : -1) * (.07 + .16 * ease(u))); });
        if (!hit) wobble(n.whole, t + n.i, .5);
        fl(n.fx, t, th, n.at.position, 1.2);
      }
      n.pc.forEach((pc, k) => {
        pc.visible = false; pc.material.color.copy(col); pc.material.emissive.copy(col); pc.material.emissiveIntensity = news ? .8 : .15;
        if (th >= NO) return;
        const from = n.p.clone().setY(Y0); let to, t0, t1, out = false;
        if (n.gn < 3) {
          t1 = T[n.gn + 1]; if (t1 >= NO) return;
          t0 = Math.max(th, t1 - 1.3);
          const c = nodes[idx(n.gn + 1, 2 * n.i + k)];
          if (hitT(c, T, single) < NO) to = c.p.clone().setY(Y0);
          else { to = V(c.p.x + .3, Y0, c.p.z + (k ? 1.9 : -1.9)); out = true; } // 밖으로 새어 나가요
        } else {
          if (news) return;
          t0 = th + .15; t1 = th + 1.1; to = V(n.p.x + 1.3, Y0, n.p.z * 1.25 + (k ? .18 : -.18)); out = true;
        }
        if (t1 <= t0) return;
        const u = (t - t0) / (t1 - t0);
        pc.visible = u > 0 && u <= 1;
        if (pc.visible) { pc.position.copy(arc(from, to, u, news ? .5 : .25)); pc.scale.setScalar((out ? 1 - .7 * u : 1) * (news ? 1 : 1.4)); }
      });
    });
  }
  function setBars(t, T, single) {
    let any = false;
    bars.forEach((b, gn) => {
      const v = single ? 1 : (1 << gn), th = T[gn], k = th >= NO ? 0 : ease((t - th) / .5), h = Math.max(.001, v * .2 * k);
      b.scale.y = h; b.position.y = h / 2; b.visible = k > 0; any = any || k > 0;
      const L = single ? num1[gn] : numD[gn]; (single ? numD : num1)[gn].visible = false;
      L.visible = k > .5; L.position.set(b.position.x, h + .25, BZ);
    });
    barLab.visible = any;
  }
  const noBars = () => { hideAll(...bars, ...numD, ...num1, barLab); };
  // 처음 소식(트럭 → 보리) 또는 처음 알갱이(왼쪽 → 첫 원자)
  const starter = (t, t0, t1, news) => {
    const u = (t - t0) / (t1 - t0); st.visible = u > 0 && u <= 1; if (!st.visible) return;
    const c = news ? cY : cG; st.material.color.copy(c); st.material.emissive.copy(c); st.material.emissiveIntensity = news ? .8 : .15; st.scale.setScalar(news ? 1 : 1.3);
    const from = news ? V(-2.65, 1.1, -1.5) : V(-3.2, .24, 0), to = news ? V(-1.8, .82, 0) : V(-1.8, .24, 0);
    st.position.copy(arc(from, to, u, news ? .6 : .2));
  };
  // 친구 → 원자 바뀌기 (k 0→1): 노란 소식 표시도 회색 알갱이 색으로, 원자 위로 내려와요
  const morph = (t, k) => {
    look(k); truck.visible = k < .99; fadeM(truckM, 1 - k);
    run(t, [-9, -9, -9, -9], false, true);
    nodes.forEach(n => {
      n.a.position.y = 0; n.mark.material.color.lerpColors(cY, cG, k); n.mark.material.emissive.lerpColors(cY, cG, k); n.mark.material.emissiveIntensity = lerp(.8, .15, k);
      n.mark.position.copy(n.p).add(V(0, lerp(.82, .52, k), 0)); n.mark.scale.setScalar(1);
    });
  };
  const allAtoms = () => nodes.forEach(n => { n.whole.visible = true; n.h.forEach(h => h.visible = false); n.mark.visible = false; n.pc.forEach(p => p.visible = false); n.fx.visible = false; n.a.position.y = 0; });

  const draw = (t, ph) => {
    hideAll(...tops, st); truck.visible = false;
    if (ph === 1) {
      look(0); truck.visible = true; fadeM(truckM, 1);
      const T = [1.6, 4.2, NO, NO]; run(t, T, false, true); setBars(t, T, false); starter(t, .5, 1.6, true);
      sayL.visible = t > 1.6 && t < 5.2;
    } else if (ph === 2) {
      look(0); truck.visible = true; fadeM(truckM, 1);
      const T = [-5, 2.0, 3.6, 5.2]; run(t, T, false, true); setBars(t, T, false);
      grow.visible = t > 5.8;
    } else if (ph === 3) {
      const k = seg(t, 1.5, 4.5);
      if (t < 5.4) { morph(t, k); setBars(9, [-5, -5, -5, -5], false); if (t > 4.8) nodes.forEach(n => n.mark.visible = false); }
      else { look(1); const T = [6.4, 7.8, 9.2, 10.6]; allAtoms(); run(t, T, false, false); setBars(t, T, false); starter(t, 5.4, 6.4, false); }
      lf.visible = ln.visible = t > 2.5;
    } else if (ph === 4) {
      look(1); const T = [1.2, 3.0, 4.4, 5.4]; run(t, T, false, false); setBars(t, T, false); starter(t, .2, 1.2, false);
      fast.visible = t > 4.6;
    } else if (ph === 5) {
      look(1);
      if (t < 6.6) { const T = [.9, 2.3, 3.7, 5.1]; run(t, T, true, false); setBars(t, T, true); starter(t, -.1, .9, false); lj.visible = t > .4; }
      else { const tt = t - 6.6, T = [.9, 2.2, 3.3, 4.1]; run(tt, T, false, false); setBars(tt, T, false); starter(tt, -.1, .9, false); lm.visible = tt > .4; }
    } else { // ph 0: 친구 → 원자 바뀌기 + 점점 많이
      const k = seg(t, .5, 3.5);
      if (t < 3.9) { morph(t, k); noBars(); }
      else { look(1); const T = [4.8, 6.3, 7.5, 8.4]; allAtoms(); run(t, T, false, false); setBars(t, T, false); starter(t, 3.9, 4.8, false); }
      lf.visible = ln.visible = t > 1.5 && t < 4.6; grow.visible = t > 8.6;
    }
    if (nm()) hideAll(...tops);
  };

  const n0 = nodes[0], n21 = nodes[idx(2, 1)], BAR = [-.0, .8, BZ];
  draw.spots = {
    1: [['🔍 보리 소식', n0.a, 2.4, '보리가 소식을 듣고 기뻐서 폴짝!', null, { loop: [.6, 2.6], slow: .5 }],
        ['🔍 두 친구에게', [-1.3, .5, 0], 3.4, '노란 소식이 두 친구에게 날아가요', null, { loop: [2.6, 4.8], slow: .5 }]],
    2: [['🔍 소식이 퍼지는 곳', [-.3, .5, 0], 3.8, '한 친구가 두 친구에게, 또 두 친구에게!', null, { loop: [1.4, 5.6], slow: .5 }],
        ['🔍 친구 수 막대', BAR, 3.6, '1, 2, 4, 8! 막대가 점점 빨리 길어져요', [0, 1.15], { loop: [1.6, 6.2], slow: .5 }]],
    3: [['🔍 바뀌는 친구', n21.at, 2.2, '친구가 그 자리에서 초록 원자로, 노란 소식은 회색 알갱이로!', null, { loop: [1.4, 4.8], slow: .5 }],
        ['🔍 회색 알갱이', [-1.3, .3, 0], 3.2, '회색 알갱이가 노란 소식처럼 날아가요', null, { loop: [5.8, 8.2], slow: .5 }]],
    4: [['🔍 쪼개지는 원자', n0.at, 2.4, '원자가 둘로 쪼개지며 회색 알갱이 둘을 내보내요', null, { loop: [.4, 3.0], slow: .5 }],
        ['🔍 친구 수 막대', BAR, 3.6, '1, 2, 4, 8! 점점 빨라져요', [0, 1.15], { loop: [2.8, 6.4], slow: .5 }]],
    5: [['🔍 하나씩', [-.3, .4, 0], 3.8, '딱 충분하면 하나가 하나만 깨워요', null, { loop: [.6, 6.4], slow: .5 }],
        ['🔍 점점 많이', BAR, 3.8, '아주 많으면 막대가 점점 빨리 길어져요', [0, 1.15], { loop: [7.2, 11.8], slow: .5 }]],
    0: [['🔍 바뀌는 친구', n21.at, 2.2, '친구가 초록 원자로, 노란 소식은 회색 알갱이로!', null, { loop: [.4, 3.8], slow: .5 }],
        ['🔍 쪼개지는 원자', n0.at, 2.6, '하나가 둘을, 둘이 넷을 깨워요', null, { loop: [3.8, 6.6], slow: .5 }],
        ['🔍 친구 수 막대', BAR, 3.6, '1, 2, 4, 8!', [0, 1.15], { loop: [6.0, 10.0], slow: .5 }]],
  };
  draw.cam = {
    1: [[1.0, 0], [3.0, 1], [6.0, -1]],
    2: [[1.2, 0], [4.6, 1], [8.2, -1]],
    3: [[1.6, 0], [5.2, -1], [6.2, 1], [9.4, -1]],
    4: [[.6, 0], [3.4, -1], [4.6, 1], [8.6, -1]],
    5: [[1.5, 0], [6.4, -1], [8.2, 1], [12.4, -1]],
    0: [[.8, 0], [3.8, 1], [6.6, -1], [8.4, 2], [11.4, -1]],
  };
  return draw;
};
