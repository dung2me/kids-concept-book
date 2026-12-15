// 4. 분자 · 원자들의 손잡기
LESSONS[3] = {
  scene: 'molecule', law: '원자들의 손잡기', title: '누구랑 손잡느냐에 따라 달라져요',
  cam: [0, 1, 9.2], tgt: [0, 0, 0], fit: 1.3, T: 10,
  story: '원자는 친구랑 손잡기를 좋아해요. 누구랑 손잡느냐에 따라 전혀 다른 것이 된대요!',
  watch: [
    ['산소 하나에 수소 둘이 다가와 손을 꼭 잡아요. 짠! 물이 됐어요.', 9.5, '🔍 「손잡는 곳」을 누르면 손잡는 게 크게 보여요!'],
    ['산소끼리 둘이 두 손을 잡으면 우리가 숨 쉬는 산소! 토끼가 쓰읍 들이마셔요.', 9],
    ['탄소 하나에 산소 둘이 붙으면 이산화탄소. 토끼가 후~ 내쉬면 나무가 냠냠 먹어요.', 9.5, '🔍 「나무」를 눌러 이산화탄소가 어디로 가는지 봐요!'],
  ],
  q: '산소 하나와 수소 둘이 손잡으면 뭐가 됐나요?',
  choices: [['💧', '물방울이 됐어요!'], ['🔥', '불꽃이 펑 났어요!'], ['🪨', '돌멩이가 됐어요!']], answer: 0,
  hint: '물방울 속에 똑같은 모양이 가득 들어 있었지요?',
  q2: '왜 물이 되었을까요?',
  choices2: [['🤝', '원자들이 손잡아서!'], ['🎨', '물감을 섞어서 그래요!'], ['🌧️', '비가 와서 젖어서!']], answer2: 0,
  hint2: '빨간 산소와 하얀 수소가 막대로 손을 꼭 잡았어요.',
  kid: '원자들이 손잡아서!',
  name: { term: '분자', what: '원자들이 손잡고 만든 작은 덩어리예요. 손잡는 원자가 달라지면 물, 산소, 이산화탄소처럼 다른 것이 돼요!' },
  habit: '숨 쉬는 산소가 잘 들어오게 하루 두세 번 창문을 열어 환기해요!',
  adult: '어른용 · 분자(molecule): 원자들이 화학 결합(공유 결합)으로 묶인 입자. H₂O(물, 굽은형, 결합각 약 104.5°), O₂(산소, 이중 결합), CO₂(이산화탄소, 직선형). 같은 원자라도 결합 방식이 다르면 다른 물질이 된다(O₂ 산소 vs O₃ 오존). 식물은 광합성으로 CO₂를 흡수하고 O₂를 내놓는다.',
};

SCENES.molecule = (g, ctx) => {
  const rodM = mat('#e2e8f0'), rods = Array.from({ length: 8 }, () => { const r = rod(.08, rodM); g.add(r); return r; });
  const hand = (r, a, b, k, off = null) => { r.visible = k > 0; if (!r.visible) return; const p = a.clone(), q = b.clone(); if (off) { p.add(off); q.add(off); } stick(r, p, p.clone().lerp(q, k)); };
  // 물
  const O = atomBall('O', 1.6, true), H1 = atomBall('H', 1.6, true), H2 = atomBall('H', 1.6, true);
  g.add(O, H1, H2);
  const drop = ball(1.7, tmat('#38bdf8', .25)); g.add(drop);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const minis = Array.from({ length: 16 }, () => { const m = water(.42); m.userData.home = V(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(1.25 * Math.cbrt(rnd())); m.userData.rot = V(rnd() * 6, rnd() * 6, 0); drop.add(m); return m; });
  // 산소 짝꿍
  const pairG = new THREE.Group(), Oa = atomBall('O', 1.6, true), Ob = atomBall('O', 1.6, true); pairG.add(Oa, Ob); g.add(pairG);
  const flow = Array.from({ length: 3 }, () => { const m = molecule([['O', -.3, 0, 0], ['O', .3, 0, 0]], [[0, 1]], .5); g.add(m); return m; });
  // 이산화탄소
  const co2G = new THREE.Group(), C = atomBall('C', 1.5, true), Oc = atomBall('O', 1.5, true), Od = atomBall('O', 1.5, true); co2G.add(C, Oc, Od); g.add(co2G);
  const co2Rods = Array.from({ length: 4 }, () => { const r = rod(.07, rodM); co2G.add(r); return r; });
  const o2Rods = Array.from({ length: 2 }, () => { const r = rod(.08, rodM); pairG.add(r); return r; });
  // 토끼 (왼쪽을 봐요)
  const bunny = new THREE.Group(), bw = '#f8fafc';
  bunny.add(ball(.55, bw, 0, -.45, 0), ball(.42, bw, 0, .25, .05));
  for (const s of [-1, 1]) { const e = ball(.12, bw, s * .15, .8, 0); e.scale.set(.8, 3, .6); bunny.add(e, ball(.05, '#1f2937', s * .16, .33, .4)); }
  const nose = ball(.06, '#f472b6', 0, .2, .46); bunny.add(nose); bunny.rotation.y = -Math.PI / 2; bunny.position.set(3.4, -.8, 0); g.add(bunny);
  const NOSE = V(2.94, -.6, 0);
  const puff = ball(.5, tmat('#e2e8f0', .5)); g.add(puff);
  // 나무
  const tree = new THREE.Group(); tree.add(cyl(.16, .22, 1.4, '#92400e', 0, -1.6, 0), ball(.75, '#22c55e', 0, -.4, 0), ball(.55, '#16a34a', -.45, -.7, .2), ball(.55, '#16a34a', .45, -.65, -.1));
  tree.position.set(-3.4, 0, 0); g.add(tree);
  const L = (s, z, c, x, y, w = 0) => { const l = label(s, z, c); l.position.set(x, y, w); g.add(l); return l; };
  const lO = L('산소', .38, '#fecaca', 0, 1.1), lH1 = L('수소', .36, '#fff', -3.6, 1.9), lH2 = L('수소', .36, '#fff', 3.6, 1.9);
  const lWater = L('물이 됐어요!', .5, '#fde047', 0, 1.9), lDrop = L('물방울 속엔 가득!', .45, '#bae6fd', 0, 2.2);
  const lPair = L('산소 짝꿍!', .48, '#fde047', 0, 1.5), lIn = L('쓰읍~ 들이마셔요', .4, '#fff', 2.6, 1.3);
  const lCO2 = L('이산화탄소', .48, '#fde047', 0, 1.5), lOut = L('후~ 내쉬어요', .4, '#fff', 2.6, 1.3), lTree = L('나무가 냠냠', .42, '#bbf7d0', -3.4, 1.2);
  const lW = L('물', .42, '#bae6fd', -2.8, 1.2), lP = L('산소', .42, '#fecaca', 0, 1.2), lC = L('이산화탄소', .42, '#e5e7eb', 2.8, 1.2);
  const all = [O, H1, H2, drop, pairG, ...flow, co2G, bunny, puff, tree, ...rods, lO, lH1, lH2, lWater, lDrop, lPair, lIn, lCO2, lOut, lTree, lW, lP, lC];
  const HP = [V(-.95, -.68, 0), V(.95, -.68, 0)];

  // 물 만들기 (center, scale)
  const waterScene = (t, end = 99) => {
    showAll(O, H1, H2); const a = seg(t, 1, 3), hk = seg(t, 3, 3.8);
    O.position.set(0, .06 * Math.sin(t * 3), 0);
    [H1, H2].forEach((h, i) => { const s = i ? 1 : -1; h.position.lerpVectors(V(4 * s, 1.3, 0), HP[i], a); h.position.y += .8 * Math.sin(a * Math.PI); });
    [O, H1, H2].forEach(o => wobble(o, t, hk > 0 ? 1.4 : .6));
    hand(rods[0], O.position, H1.position, hk); hand(rods[1], O.position, H2.position, hk);
    lO.visible = t < 3.5; lO.position.set(0, 1.1 + O.position.y, 0); lH1.visible = lH2.visible = t < 2.8;
    lH1.position.copy(H1.position).add(V(0, .75, 0)); lH2.position.copy(H2.position).add(V(0, .75, 0));
    lWater.visible = t > 3.9 && t < end;
    const spin = seg(t, 4, 5.5) * Math.sin(t * 2) * .5; [O, H1, H2].forEach(o => o.rotation.y = spin);
  };
  const draw = (t, ph) => {
    hideAll(...all); pairG.scale.setScalar(1); co2G.scale.setScalar(1); pairG.position.set(0, 0, 0); co2G.position.set(0, 0, 0);
    if (ph === 1) {
      waterScene(t, 5.6);
      const z = seg(t, 5.6, 7);
      if (z > 0) {
        const s = lerp(1, .42, z); [O, H1, H2].forEach(o => { o.position.multiplyScalar(s); o.scale.setScalar(s); });
        hand(rods[0], O.position, H1.position, 1); hand(rods[1], O.position, H2.position, 1); rods[0].scale.x = rods[0].scale.z = rods[1].scale.x = rods[1].scale.z = s;
        drop.visible = true; drop.scale.setScalar(lerp(.3, 1, z)); drop.position.set(0, .05 * Math.sin(t * 2), 0);
        minis.forEach((m, i) => { m.position.copy(m.userData.home).add(V(.05 * Math.sin(t * 5 + i), .05 * Math.cos(t * 4 + i), 0)); m.rotation.set(m.userData.rot.x + t * .8, m.userData.rot.y + t * .6, 0); });
        lDrop.visible = z > .6;
      } else [O, H1, H2].forEach(o => o.scale.setScalar(1));
    } else if (ph === 2) {
      pairG.visible = true; const a = seg(t, .4, 2.2), hk = seg(t, 2.3, 3.1), go = seg(t, 4, 6.6);
      Oa.position.set(lerp(-3.4, -.56, a), .7 * Math.sin(a * Math.PI), 0); Ob.position.set(lerp(3.4, .56, a), .7 * Math.sin(a * Math.PI), 0);
      wobble(Oa, t, 1); wobble(Ob, t, 1);
      o2Rods.forEach((r, i) => hand(r, Oa.position, Ob.position, hk, V(0, i ? .13 : -.13, 0)));
      lPair.visible = hk >= 1 && go < .3;
      bunny.visible = true; bunny.position.y = -.8 + .03 * Math.sin(t * 4);
      pairG.position.lerpVectors(V(0, 0, 0), NOSE, ease(go)); pairG.scale.setScalar(lerp(1, .12, go)); pairG.visible = go < .98;
      flow.forEach((m, i) => { const k = ((t - 4.2) * .5 + i / 3) % 1; m.visible = t > 4.2; m.position.lerpVectors(V(-2.5, 1.5 - i * .8, .3), NOSE, k); m.scale.setScalar(1 - .7 * k); m.rotation.z = t * 2 + i; });
      lIn.visible = t > 4.2; bunny.scale.setScalar(1 + .06 * Math.max(0, Math.sin(t * 3)) * (t > 4.2));
    } else if (ph === 3) {
      co2G.visible = bunny.visible = tree.visible = true;
      const a = seg(t, .4, 2.4), hk = seg(t, 2.5, 3.3), go = seg(t, 4.6, 8);
      C.position.set(0, 0, 0); Oc.position.set(lerp(-3, -1.12, a), .6 * Math.sin(a * Math.PI), 0); Od.position.set(lerp(3, 1.12, a), -.6 * Math.sin(a * Math.PI), 0);
      [C, Oc, Od].forEach(o => wobble(o, t, 1));
      co2Rods.forEach((r, i) => hand(r, C.position, i < 2 ? Oc.position : Od.position, hk, V(0, i % 2 ? .12 : -.12, 0)));
      lCO2.visible = hk >= 1 && go < .25;
      puff.visible = t > 3.6 && t < 6; const pk = seg(t, 3.6, 6); puff.position.set(NOSE.x - .3 - 1.3 * pk, NOSE.y + .2 * pk, 0); puff.scale.setScalar(.4 + 1.2 * pk); puff.material.opacity = .55 * (1 - pk);
      lOut.visible = t > 3.6 && t < 6.2;
      co2G.position.set(lerp(0, -3.4, go), lerp(0, -.4, go) + .5 * Math.sin(go * Math.PI), 0); co2G.scale.setScalar(lerp(1, .15, go)); co2G.visible = go < .98;
      lTree.visible = t > 7.4; tree.scale.setScalar(1 + .08 * seg(t, 7.6, 8.2) * Math.abs(Math.sin(t * 6)));
    } else {
      waterScene(Math.min(t, 5.6), 5.6);
      const z = seg(t, 5.6, 6.6);
      if (z > 0) {
        const s = lerp(1, .55, z), sh = V(lerp(0, -2.8, z), lerp(0, .1, z), 0);
        [O, H1, H2].forEach(o => { o.position.multiplyScalar(s).add(sh); o.scale.setScalar(s); });
        hand(rods[0], O.position, H1.position, 1); hand(rods[1], O.position, H2.position, 1); rods[0].scale.x = rods[0].scale.z = rods[1].scale.x = rods[1].scale.z = s;
        pairG.visible = co2G.visible = true; const k = seg(t, 6.2, 7.2);
        pairG.scale.setScalar(.55 * k); Oa.position.set(-.56, 0, 0); Ob.position.set(.56, 0, 0); o2Rods.forEach((r, i) => hand(r, Oa.position, Ob.position, 1, V(0, i ? .13 : -.13, 0)));
        co2G.scale.setScalar(.5 * seg(t, 6.8, 7.8)); co2G.position.set(2.8, 0, 0); C.position.set(0, 0, 0); Oc.position.set(-1.12, 0, 0); Od.position.set(1.12, 0, 0);
        co2Rods.forEach((r, i) => hand(r, C.position, i < 2 ? Oc.position : Od.position, 1, V(0, i % 2 ? .12 : -.12, 0)));
        [O, H1, H2, Oa, Ob, C, Oc, Od].forEach(o => wobble(o, t, .8));
        lW.visible = t > 6.6; lP.visible = t > 7.2; lC.visible = t > 7.8;
      } else [O, H1, H2].forEach(o => o.scale.setScalar(1));
    }
  };
  const bondMid = () => g.localToWorld(O.position.clone().lerp(H1.position, .5));
  draw.spots = {
    1: [['🔍 손잡는 곳', bondMid, 1.7, '산소와 수소가 손을 꼭 잡아요'], ['🔍 물방울 속', [0, 0, 0], 3, '물방울 속엔 똑같은 물 알갱이가 가득해요']],
    2: [['🔍 산소 짝꿍', pairG, 2.6, '산소 원자 둘이 두 손을 꼭 잡았어요'], ['🔍 토끼 코', [2.94, -.6, 0], 2.2, '쓰읍~ 산소를 들이마셔요']],
    3: [['🔍 이산화탄소', co2G, 3, '탄소 하나에 산소 둘이 붙었어요'], ['🔍 나무', [-3.4, -.5, 0], 3, '나무는 이산화탄소를 먹고 산소를 내놓아요']],
    0: [['🔍 손잡는 곳', bondMid, 1.7]],
  };
  return draw;
};
